import React, { useEffect, useRef, useState } from 'react';

const UNCAPPED = 'clamp(4.5rem, 24.5vw, 32rem)';

/** Giant display word whose letters roll up when it scrolls into view. */
export const Word: React.FC<{ text: string; id?: string }> = ({ text, id }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fit the word to its column. Long words (INTELLIGENCE) shrink to fit instead of squeezing their
  // letters; on phones every word fills the full width so all five look equally big.
  // Re-fits whenever any letter changes size (font swap, resize, rotation), and verifies the result.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const measure = () => Array.from(el.children).reduce((w, c) => w + c.getBoundingClientRect().width, 0);
    const fit = () => {
      raf = 0;
      const avail = el.clientWidth;
      if (!avail) return;
      el.style.fontSize = UNCAPPED; // the CSS cap is only a first-paint safety net
      const base = parseFloat(getComputedStyle(el).fontSize);
      const natural = measure();
      if (!natural) return;
      const fill = window.matchMedia('(max-width: 860px)').matches;
      if (!fill && natural <= avail) return;
      let size = ((base * avail) / natural) * 0.97;
      el.style.fontSize = `${size}px`;
      // Glyph widths are not perfectly linear (hinting, pixel rounding): verify and shrink if needed.
      for (let i = 0; i < 4; i += 1) {
        const w = measure();
        if (w <= avail * 0.995) break;
        size *= (avail / w) * 0.98;
        el.style.fontSize = `${size}px`;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(fit);
    };
    fit();
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready.then(schedule).catch(() => undefined);
    fonts?.addEventListener?.('loadingdone', schedule);
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    const timers = [300, 1200, 3000].map((ms) => window.setTimeout(schedule, ms));
    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(schedule);
      if (el.parentElement) ro.observe(el.parentElement);
      Array.from(el.children).forEach((c) => ro?.observe(c));
    }
    return () => {
      if (raf) cancelAnimationFrame(raf);
      fonts?.removeEventListener?.('loadingdone', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      timers.forEach(window.clearTimeout);
      ro?.disconnect();
    };
  }, [text]);

  return (
    <h2 ref={ref} id={id} className={`word${seen ? ' word--in' : ''}`} aria-label={text} style={{ '--len': text.length } as React.CSSProperties}>
      {text.split('').map((c, i) => (
        <span key={i} className="word__mask" aria-hidden="true">
          <span className="word__ch" style={{ transitionDelay: `${i * 40}ms` }}>
            {c}
          </span>
        </span>
      ))}
    </h2>
  );
};
