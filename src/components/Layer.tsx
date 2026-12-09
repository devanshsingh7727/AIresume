import React, { useEffect, useRef } from 'react';
import { Layer as LayerData } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Word } from './Word';

/** One flat-colour block in the descent: giant word, cut-out object, then the evidence. */
export const Layer: React.FC<{ data: LayerData; children?: React.ReactNode }> = ({ data, children }) => {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Object drifts and tilts a little as the block crosses the viewport.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2;
      const p = Math.max(-1, Math.min(1, (mid - window.innerHeight / 2) / window.innerHeight));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const style = { '--bg': data.bg, '--ink': data.ink, '--mute': data.mute } as React.CSSProperties;

  return (
    <section ref={ref} id={data.id} className="layer" style={style} aria-labelledby={`${data.id}-word`} data-layer={data.n}>
      <div className="layer__top">
        <span>
          {data.n} / 05
        </span>
        <span>{data.line}</span>
      </div>
      <Word text={data.word} id={`${data.id}-word`} />
      <div className="layer__body">
        <div className="layer__main">
          <ul className="items">
            {data.items.map((it) => (
              <li key={it.title}>
                <p className="items__meta">{it.meta}</p>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                {it.link && (
                  <a href={it.link.href} target="_blank" rel="noopener noreferrer">
                    {it.link.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
          {children}
        </div>
        <img
          className="layer__object"
          src={`${process.env.PUBLIC_URL}/objects/${data.object}.webp`}
          alt={data.alt}
          width={800}
          height={800}
          loading="lazy"
        />
      </div>
    </section>
  );
};
