import React, { useEffect, useRef, useState } from 'react';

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
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize);
      const natural = Array.from(el.children).reduce((w, c) => w + c.getBoundingClientRect().width, 0);
      const avail = el.clientWidth;
      if (!natural || !avail) return;
      const fill = window.matchMedia('(max-width: 860px)').matches;
      if (fill || natural > avail) el.style.fontSize = `${((base * avail) / natural) * 0.99}px`;
    };
    fit();
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready.then(fit).catch(() => undefined);
    fonts?.addEventListener?.('loadingdone', fit);
    window.addEventListener('resize', fit);
    const ro = 'ResizeObserver' in window && el.parentElement ? new ResizeObserver(fit) : null;
    if (ro && el.parentElement) ro.observe(el.parentElement);
    return () => {
      fonts?.removeEventListener?.('loadingdone', fit);
      window.removeEventListener('resize', fit);
      ro?.disconnect();
    };
  }, [text]);

  return (
    <h2 ref={ref} id={id} className={`word${seen ? ' word--in' : ''}`} aria-label={text}>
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
