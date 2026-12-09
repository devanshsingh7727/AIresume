import React, { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { Layer } from './components/Layer';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import {
  person,
  proof,
  layers,
  path,
  sentinelCopy,
  thesisCopy,
  skills,
  education,
  certifications,
  achievements,
  lookingFor,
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
    // Safety net: never hold the page hostage if animation frames are throttled.
    const fallback = window.setTimeout(onDone, 1600);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
    };
  }, [onDone]);
  return (
    <div className="preloader" role="status" aria-label="Loading">
      <span className="preloader__n">{n}</span>
      <span className="preloader__t">Going down the stack</span>
    </div>
  );
};

const Decision: React.FC<{ text: string }> = ({ text }) => (
  <div className="hardcall">
    <h3>The key decision</h3>
    <p>{text}</p>
  </div>
);

const Dots: React.FC<{ on: number[] }> = ({ on }) => (
  <span className="dots" role="img" aria-label={`Touched layers: ${on.map((i) => layers[i].what).join(', ')}`}>
    {layers.map((l, i) => (
      <i key={l.id} className={on.includes(i) ? 'on' : ''} style={{ background: on.includes(i) ? l.bg : 'transparent' }} />
    ))}
  </span>
);

const StoryFilm: React.FC<{ reduced: boolean }> = ({ reduced }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const autoPaused = useRef(false); // true while WE paused it because it scrolled away
  const userPaused = useRef(false); // true if the visitor paused it themselves
  const [muted, setMuted] = useState(true);

  // Play (muted) when at least half the film is on screen; pause when it leaves.
  useEffect(() => {
    const v = ref.current;
    if (!v || reduced || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (!userPaused.current) v.play().catch(() => undefined);
          } else if (!v.paused) {
            autoPaused.current = true;
            v.pause();
          }
        }),
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  const onPause = () => {
    if (autoPaused.current) autoPaused.current = false;
    else if (!ref.current?.ended) userPaused.current = true;
  };
  const onPlay = () => {
    userPaused.current = false;
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.paused) v.play().catch(() => undefined);
  };

  return (
    <div className="film__wrap">
      <video
        ref={ref}
        className="film"
        controls
        muted
        playsInline
        preload="metadata"
        poster={`${process.env.PUBLIC_URL}/story/poster.jpg`}
        aria-label="35-second film of my career, with voiceover, music and on-screen captions"
        onPause={onPause}
        onPlay={onPlay}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      >
        <source src={`${process.env.PUBLIC_URL}/story/story.mp4`} type="video/mp4" />
      </video>
      {muted && <button type="button" className="film__tap" aria-label="Unmute the film" onClick={toggleSound} />}
      <button type="button" className="film__sound" onClick={toggleSound} aria-pressed={!muted}>
        {muted ? 'Unmute: tap for sound' : 'Mute'}
      </button>
    </div>
  );
};

const App: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState('');
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (reduced) setReady(true);
  }, [reduced]);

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
      <a className="skip" href="#story">
        Skip to my story
      </a>

      <header className="nav">
        <a href="#top" aria-label="Devansh Singh, top of page">
          DS
        </a>
        <nav aria-label="Primary">
          <a href="#story">Story</a>
          <a href="#interface">Work</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <nav className="rail" aria-label="Where you are in the stack">
        {layers.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''} aria-current={active === l.id ? 'true' : undefined}>
            <i style={{ background: l.bg }} aria-hidden="true" />
            <span>
              {l.n} {l.what}
            </span>
          </a>
        ))}
      </nav>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <p className="hero__top">
            {person.role} <span>·</span> {person.location}
          </p>
          <img
            className="hero__totem"
            src={`${process.env.PUBLIC_URL}/objects/totem.webp`}
            alt="Five objects stacked like a tower: a phone, cables, a watch movement, a stethoscope and a shipping container, standing for the five layers of a product"
            width={325}
            height={1100}
          />
          <h1 id="hero-title" className="hero__title">
            <span className="line">
              <span>{person.first}</span>
            </span>
            <span className="line">
              <span>{person.last}</span>
            </span>
          </h1>
          <p className="hero__lede">{person.headline}</p>
          <p className="hero__open">
            <b>Open to:</b> {lookingFor}
          </p>
          <div className="hero__cta">
            <a className="btn btn--solid" href="#story">
              Watch my story · 35 s
            </a>
            <a className="btn" href={person.cv} download>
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
        </section>

        <section id="story" className="story" aria-labelledby="story-title">
          <div className="story__film">
            <h2 id="story-title" className="story__title">
              My story, in 35 seconds
            </h2>
            <StoryFilm reduced={reduced} />
            <p className="story__note">Plays muted as you scroll to it. Tap Unmute for the voiceover and music. Made with OpenMontage and Remotion.</p>
          </div>
          <div className="story__key">
            <h3>How to read this page</h3>
            <p>
              Every product has five layers. Scroll down the stack: each layer has its own colour, and the deeper you go, the darker it gets.
            </p>
            <ol className="key">
              {layers.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>
                    <i style={{ background: l.bg }} aria-hidden="true" />
                    <span>
                      <b>
                        {l.n} {l.word.charAt(0) + l.word.slice(1).toLowerCase()}
                      </b>
                      {l.what}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="path" className="paper path" aria-labelledby="path-title">
          <h2 id="path-title" className="paper__title">
            The path
          </h2>
          <p className="path__intro">Oldest first. The dots show which layers each role touched.</p>
          <ol className="timeline">
            {path.map((s) => (
              <li key={s.org + s.when}>
                <div className="timeline__when">
                  {s.when}
                  <Dots on={s.layers} />
                </div>
                <div>
                  <h3>
                    {s.title} <span>· {s.org}</span>
                  </h3>
                  <p className="timeline__result">{s.result}</p>
                  <details>
                    <summary>More detail</summary>
                    <ul>
                      {s.more.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </details>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {layers.map((l) => (
          <Layer key={l.id} data={l}>
            {l.id === 'intelligence' && (
              <div className="feature">
                <p className="items__meta">{sentinelCopy.kicker}</p>
                <h3 className="feature__title">{sentinelCopy.title}</h3>
                <p className="feature__body">{sentinelCopy.body}</p>
                <Decision text={sentinelCopy.hardCall} />
              </div>
            )}
            {l.id === 'evidence' && (
              <div className="feature">
                <p className="items__meta">{thesisCopy.kicker}</p>
                <h3 className="feature__title">{thesisCopy.title}</h3>
                <p className="feature__body">{thesisCopy.body}</p>
                <Decision text={thesisCopy.hardCall} />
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

        <section id="background" className="paper" aria-labelledby="bg-title">
          <h2 id="bg-title" className="paper__title">
            Background
          </h2>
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
