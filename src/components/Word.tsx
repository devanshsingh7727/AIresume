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
