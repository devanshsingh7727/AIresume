import React, { useEffect, useMemo, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type Level = 'GREEN' | 'YELLOW' | 'RED';

interface Scenario {
  id: string;
  label: string;
  hr: number[];
  rr: number[];
  temp: number[];
  note: string;
  predictor: number; // illustrative risk, 0..1
  narrative: number; // illustrative flag strength, 0..1
  council: Level; // what the deliberation concludes when the AI is online
}

// Scripted for this page. Not real patient data, not the real models.
const SCENARIOS: Scenario[] = [
  {
    id: 'stable',
    label: 'Stable',
    hr: [72, 74, 73, 75, 74],
    rr: [14, 15, 14, 15, 14],
    temp: [36.8, 36.9, 36.8, 36.9, 36.8],
    note: 'Resting comfortably, eating well.',
    predictor: 0.08,
    narrative: 0.05,
    council: 'GREEN',
  },
  {
    id: 'unclear',
    label: 'Early, unclear',
    hr: [84, 88, 92, 96, 99],
    rr: [18, 19, 20, 21, 22],
    temp: [37.2, 37.4, 37.5, 37.7, 37.9],
    note: 'Seems more confused than this morning. Family says not herself.',
    predictor: 0.62,
    narrative: 0.71,
    council: 'RED',
  },
  {
    id: 'crashing',
    label: 'Deteriorating',
    hr: [88, 98, 108, 118, 126],
    rr: [20, 24, 27, 30, 32],
    temp: [37.9, 38.4, 38.8, 39.1, 39.4],
    note: 'Shivering, very drowsy.',
    predictor: 0.93,
    narrative: 0.8,
    council: 'RED',
  },
];

const STAGES = ['Propose', 'Cross-examine', 'Synthesise'];

const criteria = (s: Scenario) => {
  const hr = s.hr[s.hr.length - 1];
  const rr = s.rr[s.rr.length - 1];
  const t = s.temp[s.temp.length - 1];
  return [
    { label: `HR ${hr} > 90`, met: hr > 90 },
    { label: `RR ${rr} > 20`, met: rr > 20 },
    { label: `Temp ${t.toFixed(1)} outside 36.0–38.0`, met: t > 38 || t < 36 },
  ];
};

const Spark: React.FC<{ label: string; values: number[]; unit: string }> = ({ label, values, unit }) => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pts = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${28 - ((v - min) / Math.max(1e-6, max - min || 1)) * 24 - 2}`)
    .join(' ');
  return (
    <div className="spark">
      <span>{label}</span>
      <svg viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <strong>
        {values[values.length - 1]}
        {unit}
      </strong>
    </div>
  );
};

export const SentinelDemo: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [sid, setSid] = useState('unclear');
  const [offline, setOffline] = useState(false);
  const [phase, setPhase] = useState(0);

  const s = SCENARIOS.find((x) => x.id === sid) as Scenario;
  const met = useMemo(() => criteria(s).filter((c) => c.met).length, [s]);
  const rulesConfident = met !== 2;
  const deliberates = !rulesConfident && !offline;
  const totalPhases = deliberates ? STAGES.length + 1 : 1;

  let level: Level;
  let tier: string;
  let why: string;
  if (rulesConfident) {
    level = met >= 3 ? 'RED' : 'GREEN';
    tier = 'Fast path: simple rules decide';
    why = 'The rules are confident, so the big AI model is never called. It is fast, cheap, and works even if the AI is down.';
  } else if (offline) {
    level = 'YELLOW';
    tier = 'AI is offline: safe fallback';
    why = 'The rules can’t settle this one and the AI is down. It still raises an alert: YELLOW, for a clinician to review, instead of guessing.';
  } else {
    level = s.council;
    tier = 'Slow path: the AI council debates';
    why = 'The rules are split, so the big AI model is allowed to weigh in. The predictor and the note-reader agree, and the cross-examination upgrades the alert.';
  }

  useEffect(() => {
    if (reduced) {
      setPhase(totalPhases);
      return;
    }
    setPhase(0);
    const timers: number[] = [];
    for (let i = 1; i <= totalPhases; i++) timers.push(window.setTimeout(() => setPhase(i), 650 * i));
    return () => timers.forEach(clearTimeout);
  }, [sid, offline, reduced, totalPhases]);

  const done = phase >= totalPhases;
  const stageIdx = deliberates ? phase - 1 : -1; // phase 1 = agents report, then stages

  return (
    <div className="demo">
      <p className="demo__try">Try it: pick a patient, then switch the AI off and see what happens.</p>
      <div className="demo__controls">
        <div role="group" aria-label="Patient scenario" className="seg">
          {SCENARIOS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === sid} onClick={() => setSid(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <label className="switch">
          <input type="checkbox" checked={offline} onChange={(e) => setOffline(e.target.checked)} />
          <span>AI offline</span>
        </label>
      </div>

      <div className="demo__vitals">
        <Spark label="Heart rate" values={s.hr} unit=" bpm" />
        <Spark label="Resp. rate" values={s.rr} unit="/min" />
        <Spark label="Temp" values={s.temp} unit="°C" />
      </div>

      <div className="demo__agents">
        <div className={`agent${phase >= 1 ? ' on' : ''}`}>
          <h4>Clinical rules</h4>
          <p className="agent__big">{met}/3</p>
          <ul>
            {criteria(s).map((c) => (
              <li key={c.label} className={c.met ? 'met' : ''}>
                {c.met ? '● ' : '○ '}
                {c.label}
              </li>
            ))}
          </ul>
        </div>
        <div className={`agent${phase >= 1 ? ' on' : ''}${offline && !rulesConfident ? ' off' : ''}`}>
          <h4>XGBoost predictor</h4>
          <p className="agent__big">{offline && !rulesConfident ? '–' : s.predictor.toFixed(2)}</p>
          <p className="agent__sub">{offline && !rulesConfident ? 'not consulted' : 'illustrative risk score'}</p>
        </div>
        <div className={`agent${phase >= 1 ? ' on' : ''}${offline && !rulesConfident ? ' off' : ''}`}>
          <h4>Note reader</h4>
          <p className="agent__big">{offline && !rulesConfident ? '–' : s.narrative > 0.5 ? 'Flag' : 'Clear'}</p>
          <p className="agent__sub">“{s.note}”</p>
        </div>
        <div className={`agent${phase >= 1 ? ' on' : ''}`}>
          <h4>Budget controller</h4>
          <p className="agent__big">{rulesConfident ? 'Skip' : offline ? 'N/A' : 'Allow'}</p>
          <p className="agent__sub">
            {rulesConfident ? 'big model not needed' : offline ? 'big model unavailable' : 'big model may weigh in'}
          </p>
        </div>
      </div>

      <ol className="demo__stages" aria-label="Orchestrator stages">
        {STAGES.map((name, i) => (
          <li key={name} className={!deliberates ? 'skip' : stageIdx >= i + 1 ? 'on' : ''}>
            {name}
          </li>
        ))}
      </ol>

      <div className={`demo__result demo__result--${level.toLowerCase()}`} aria-live="polite">
        {done ? (
          <>
            <span className="pill">{level}</span>
            <div>
              <strong>{tier}</strong>
              <p>{why}</p>
              <p className="demo__human">Clinician reviews and decides.</p>
            </div>
          </>
        ) : (
          <span className="demo__wait">Agents reporting…</span>
        )}
      </div>

      <p className="demo__note">
        Illustration of the architecture. Thresholds and scores are scripted for this page. This is not clinical software, and not
        the real SENTINEL models.
      </p>
    </div>
  );
};
