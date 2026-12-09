import React, { useEffect, useRef, useState } from 'react';
import { Chapter as ChapterData } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const frameUrl = (id: string, i: number) =>
  `${process.env.PUBLIC_URL}/media/${id}/f_${String(i + 1).padStart(4, '0')}.webp`;

/** Pinned chapter: a canvas scrubs a pre-rendered turntable while the page scrolls. */
export const Chapter: React.FC<{ data: ChapterData }> = ({ data }) => {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frames = useRef<(HTMLImageElement | undefined)[]>([]);
  const lastDrawn = useRef(-1);
  const [near, setNear] = useState(false);
  const [progress, setProgress] = useState(0);

  // Start loading frames only when the chapter is within ~1.5 screens.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && setNear(true),
      { rootMargin: '150% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let cancelled = false;

    const draw = (index: number) => {
      // Nearest loaded frame at or below the requested one, so the canvas never flashes blank.
      let i = index;
      while (i >= 0 && !frames.current[i]) i--;
      if (i < 0) {
        i = index;
        while (i < data.frames && !frames.current[i]) i++;
      }
      const img = frames.current[i];
      if (!img || i === lastDrawn.current) return;
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      lastDrawn.current = i;
    };

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          frames.current[i] = img;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(data.id, i);
      });

    const loadAll = async () => {
      // Poster (middle) first, then the rest in order; reduced motion only needs the poster.
      const poster = reduced ? 0 : Math.floor(data.frames / 2);
      await load(poster);
      if (cancelled) return;
      draw(poster);
      if (reduced) return;
      for (let i = 0; i < data.frames && !cancelled; i += 4) {
        await Promise.all([i, i + 1, i + 2, i + 3].filter((n) => n < data.frames).map(load));
      }
    };
    loadAll();

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const section = sectionRef.current;
        if (!section || reduced) return;
        const rect = section.getBoundingClientRect();
        const span = rect.height - window.innerHeight;
        const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, span)));
        setProgress(p);
        draw(Math.round(p * (data.frames - 1)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [near, reduced, data.id, data.frames]);

  const style = { '--accent': data.accent, '--glow': data.glow } as React.CSSProperties;

  return (
    <section
      ref={sectionRef}
      id={data.id}
      className={`chapter${reduced ? ' chapter--static' : ''}`}
      style={style}
      aria-labelledby={`${data.id}-title`}
    >
      <div className="chapter__pin">
        <div className="chapter__ghost" aria-hidden="true">
          {data.ghost}
        </div>
        <div className="chapter__stage">
          <canvas
            ref={canvasRef}
            className="chapter__canvas"
            role="img"
            aria-label={`Generated 3D render representing ${data.title}`}
          />
        </div>
        <div className="chapter__copy">
          <p className="chapter__index">
            <span>{data.index}</span> / 05 · {data.kicker}
          </p>
          <h2 id={`${data.id}-title`} className="chapter__title">
            {data.title}
          </h2>
          <p className="chapter__blurb">{data.blurb}</p>
          <ul className="chapter__points">
            {data.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <ul className="chip-row" aria-label="Technologies">
            {data.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
          {data.link && (
            <a className="chapter__link" href={data.link.href} target="_blank" rel="noopener noreferrer">
              {data.link.label} <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
        <div className="chapter__bar" aria-hidden="true">
          <i style={{ transform: `scaleY(${progress})` }} />
        </div>
      </div>
    </section>
  );
};
