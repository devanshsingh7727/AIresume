import React, { useCallback, useEffect, useState } from 'react';
import './App.css';
import { Layer } from './components/Layer';
import { SentinelDemo } from './components/SentinelDemo';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import {
  person,
  proof,
  layers,
  sentinelCopy,
  thesisCopy,
  experience,
  skills,
  education,
  certifications,
  achievements,
} from './data/profile';

const Preloader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1000);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return (
    <div className="preloader" role="status" aria-label="Loading">
      <span className="preloader__n">{n}</span>
      <span className="preloader__t">Going down the stack</span>
    </div>
  );
};

const HardCall: React.FC<{ text: string }> = ({ text }) => (
  <div className="hardcall">
    <h3>The hard call</h3>
    <p>{text}</p>
  </div>
);

const App: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState('');
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (reduced) setReady(true);
  }, [reduced]);

  // Depth rail: which layer is on screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    layers.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className={`site${ready ? ' site--ready' : ''}`}>
      {!ready && !reduced && <Preloader onDone={done} />}
      <a className="skip" href="#interface">
        Skip to work
      </a>

      <header className="nav">
        <a href="#top" aria-label="Devansh Singh, top of page">
          DS
        </a>
        <nav aria-label="Primary">
          <a href="#interface">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <nav className="rail" aria-label="Depth">
        {layers.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''} aria-current={active === l.id ? 'true' : undefined}>
            <span>{l.n}</span>
            <em>{l.word.charAt(0) + l.word.slice(1).toLowerCase()}</em>
          </a>
        ))}
      </nav>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <p className="hero__top">
            {person.role} <span>·</span> {person.location}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="line">
              <span>{person.first}</span>
            </span>
            <span className="line">
              <span>{person.last}</span>
            </span>
          </h1>
          <p className="hero__lede">
            I work <em>every</em> layer of the stack, from the screen in your hand to the cluster it runs on.
          </p>
          <div className="hero__cta">
            <a className="btn btn--solid" href={person.cv} download>
              Download CV
            </a>
            <a className="btn" href={`mailto:${person.email}`}>
              Email me
            </a>
          </div>
          <ul className="proof" aria-label="Highlights">
            {proof.map((p) => (
              <li key={p.label}>
                <strong>{p.value}</strong>
                <span>{p.label}</span>
                <em>{p.note}</em>
              </li>
            ))}
          </ul>
          <a className="hero__down" href="#interface">
            Descend <span aria-hidden="true">↓</span>
          </a>
        </section>

        {layers.map((l) => (
          <Layer key={l.id} data={l}>
            {l.id === 'intelligence' && (
              <div className="feature">
                <p className="items__meta">{sentinelCopy.kicker}</p>
                <h3 className="feature__title">{sentinelCopy.title}</h3>
                <p className="feature__body">{sentinelCopy.body}</p>
                <HardCall text={sentinelCopy.hardCall} />
                <SentinelDemo />
              </div>
            )}
            {l.id === 'evidence' && (
              <div className="feature">
                <p className="items__meta">{thesisCopy.kicker}</p>
                <h3 className="feature__title">{thesisCopy.title}</h3>
                <p className="feature__body">{thesisCopy.body}</p>
                <HardCall text={thesisCopy.hardCall} />
                <ol className="pipeline">
                  {thesisCopy.steps.map((st, i) => (
                    <li key={st.name}>
                      <span className="pipeline__n">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h4>{st.name}</h4>
                        <p>{st.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Layer>
        ))}

        <section id="experience" className="paper" aria-labelledby="exp-title">
          <h2 id="exp-title" className="paper__title">
            The receipts
          </h2>
          <ol className="timeline">
            {experience.map((r) => (
              <li key={r.org + r.when}>
                <div className="timeline__when">{r.when}</div>
                <div>
                  <h3>
                    {r.title} <span>· {r.org}</span>
                  </h3>
                  <p className="timeline__place">{r.place}</p>
                  <ul>
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="paper__cols">
            <div>
              <h3 className="paper__sub">Skills</h3>
              <dl className="skills">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt>{s.group}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="paper__sub">Education</h3>
              <ul className="plain">
                {education.map((e) => (
                  <li key={e.what}>
                    <strong>{e.what}</strong>
                    <span>
                      {e.where} · {e.when}
                    </span>
                    <em>{e.note}</em>
                  </li>
                ))}
              </ul>
              <h3 className="paper__sub">Certifications</h3>
              <ul className="plain plain--tight">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <h3 className="paper__sub">Recognition</h3>
              <ul className="plain plain--tight">
                {achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <h2>
          Bottom <em>of the</em> stack.
        </h2>
        <p>Open to AI/ML, GenAI and full-stack engineering roles. Dublin or remote.</p>
        <div className="hero__cta">
          <a className="btn btn--solid" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <a className="btn" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn" href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="btn" href={person.cv} download>
            Download CV
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
