import React, { useEffect, useRef, useState } from 'react';
import { Layer as LayerData } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Word } from './Word';

const FRAMES = 36;
const frameUrl = (id: string, i: number) => `${process.env.PUBLIC_URL}/objects/${id}/f_${String(i + 1).padStart(4, '0')}.webp`;

/** One flat-colour block in the descent: giant word, cut-out object, then the evidence. */
export const Layer: React.FC<{ data: LayerData; children?: React.ReactNode }> = ({ data, children }) => {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frames = useRef<(HTMLImageElement | undefined)[]>([]);
  const lastDrawn = useRef(-1);
  const [spin, setSpin] = useState(false);

  // Load the turntable frames when the block is near, then scrub them with scroll.
  useEffect(() => {
    const el = ref.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!el || !canvas || !ctx || reduced || !('IntersectionObserver' in window)) return;
    // Respect Data Saver; on small or low-memory devices load every second frame.
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    const step = window.matchMedia('(max-width: 860px)').matches || (nav.deviceMemory !== undefined && nav.deviceMemory < 4) ? 2 : 1;
    let cancelled = false;
    let started = false;

    const draw = (index: number) => {
      let i = index;
      while (i >= 0 && !frames.current[i]) i--;
      if (i < 0) {
        i = index;
        while (i < FRAMES && !frames.current[i]) i++;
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
        img.src = frameUrl(data.object, i);
      });

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      draw(Math.round(prog * (FRAMES - 1)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const start = async () => {
      if (started) return;
      started = true;
      await load(0);
      if (cancelled || !frames.current[0]) return;
      setSpin(true);
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      for (let i = step; i < FRAMES && !cancelled; i += 4 * step) {
        await Promise.all([0, 1, 2, 3].map((k) => i + k * step).filter((n) => n < FRAMES).map(load));
        update();
      }
    };

    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && start(), { rootMargin: '100% 0px' });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced, data.object]);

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
          Layer {data.n} of 05 · {data.what}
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
        <div className={`layer__object${spin ? ' layer__object--spin' : ''}`}>
          <img
            src={`${process.env.PUBLIC_URL}/objects/${data.object}.webp`}
            alt={data.alt}
            width={800}
            height={800}
            loading="lazy"
          />
          <canvas ref={canvasRef} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
