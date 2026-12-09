import React, { useEffect, useState } from 'react';
import './App.css';
import { Chapter } from './components/Chapter';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import {
  person,
  proof,
  chapters,
  experience,
  skills,
  education,
  certifications,
  achievements,
  marquee,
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
          <div className="hero__ghost" aria-hidden="true">
            <span>{person.first}</span>
            <span>{person.last}</span>
          </div>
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
            {chapters.map((c) => (
              <a key={c.id} href={`#${c.id}`} style={{ '--accent': c.accent } as React.CSSProperties}>
                <i aria-hidden="true" />
                <span>{c.index}</span> {c.title}
              </a>
            ))}
          </nav>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        </div>

        <div id="work" className="work-intro">
          <h2>Selected work</h2>
          <p>Five projects, one pipeline: data, model, agent, product, production. Scroll to turn each one.</p>
        </div>

        {chapters.map((c) => (
          <Chapter key={c.id} data={c} />
        ))}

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
        <h2>
          Let’s build
          <br />
          something.
        </h2>
        <p>Open to AI/ML, GenAI and full-stack engineering roles in Dublin and remote.</p>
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
        <small>
          Hero objects generated with OpenMontage (OpenAI image + xAI video), then scrubbed with scroll.
        </small>
      </footer>
    </div>
  );
};

export default App;
