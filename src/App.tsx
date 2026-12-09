import React, { useEffect, useState } from 'react';
import './App.css';
import { Chapter } from './components/Chapter';
import { SentinelDemo } from './components/SentinelDemo';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import {
  person,
  proof,
  launch,
  also,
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
    const total = 1100;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return (
    <div className="preloader" role="status" aria-label="Loading">
      <span className="preloader__n">{String(n).padStart(3, '0')}</span>
      <span className="preloader__t">{person.name}</span>
    </div>
  );
};

const App: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const done = React.useCallback(() => setReady(true), []);

  useEffect(() => {
    if (reduced) setReady(true);
  }, [reduced]);

  return (
    <div className={`site${ready ? ' site--ready' : ''}`}>
      {!ready && !reduced && <Preloader onDone={done} />}
      <a className="skip" href="#work">
        Skip to selected work
      </a>

      <header className="nav">
        <a className="nav__brand" href="#top" aria-label="Devansh Singh, top of page">
          DS
        </a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <p className="hero__eyebrow">
            {person.role} · {person.location}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="line">
              <span>{person.first}</span>
            </span>
            <span className="line">
              <span>{person.last}</span>
            </span>
          </h1>
          <p className="hero__headline">{person.headline}</p>
          <p className="hero__summary">{person.summary}</p>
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

          <nav className="index" aria-label="Selected work index">
            <a href="#sentinel">SENTINEL Protocol</a>
            <a href="#thesis">Clinical QA thesis</a>
            <a href="#myradiq">MyRadiq</a>
            <a href="#also">BuildaCopilot · LocalLLMChat</a>
          </nav>
        </section>

        <section id="work" className="case case--sentinel" style={{ '--accent': '#3dff9a' } as React.CSSProperties} aria-labelledby="sentinel">
          <div className="case__copy">
            <p className="kicker">{sentinelCopy.kicker}</p>
            <h2 id="sentinel">{sentinelCopy.title}</h2>
            <p className="case__body">{sentinelCopy.body}</p>
            <div className="hardcall">
              <h3>The hard call</h3>
              <p>{sentinelCopy.hardCall}</p>
            </div>
            <ul className="chip-row" aria-label="Technologies">
              {sentinelCopy.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <SentinelDemo />
        </section>

        <section id="thesis" className="case case--thesis" style={{ '--accent': '#ff6ec7' } as React.CSSProperties} aria-labelledby="thesis-title">
          <div className="case__copy">
            <p className="kicker">{thesisCopy.kicker}</p>
            <h2 id="thesis-title">{thesisCopy.title}</h2>
            <p className="case__body">{thesisCopy.body}</p>
            <div className="hardcall">
              <h3>The hard call</h3>
              <p>{thesisCopy.hardCall}</p>
            </div>
            <ul className="chip-row" aria-label="Technologies">
              {thesisCopy.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <ol className="pipeline">
            {thesisCopy.steps.map((st, i) => (
              <li key={st.name}>
                <span className="pipeline__n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{st.name}</h3>
                  <p>{st.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <Chapter data={launch} />

        <section id="also" className="block" aria-labelledby="also-title">
          <h2 id="also-title" className="block__title">
            Also shipped
          </h2>
          <div className="cards">
            {also.map((c) => (
              <article key={c.id} className="card" style={{ '--accent': c.accent } as React.CSSProperties}>
                <img
                  src={`${process.env.PUBLIC_URL}/media/${c.id}/f_0024.webp`}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                />
                <p className="kicker">{c.kicker}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="chip-row" aria-label="Technologies">
                  {c.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                {c.link && (
                  <a href={c.link.href} target="_blank" rel="noopener noreferrer">
                    {c.link.label} <span aria-hidden="true">→</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="block" aria-labelledby="exp-title">
          <h2 id="exp-title" className="block__title">
            Experience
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
        </section>

        <section id="skills" className="block" aria-labelledby="skills-title">
          <h2 id="skills-title" className="block__title">
            Skills
          </h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="block block--cols" aria-labelledby="edu-title">
          <div>
            <h2 id="edu-title" className="block__title">
              Education
            </h2>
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
            <h3 className="block__sub">Certifications</h3>
            <ul className="plain plain--tight">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="block__title">Recognition</h2>
            <ul className="plain plain--tight">
              {achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <h2>Contact</h2>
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
