'use client';

import { useEffect, useRef } from 'react';

type Seg = { text: string; accent?: boolean; style?: React.CSSProperties };

/**
 * Section heading with a left-to-right "typed" reveal. The full text is always
 * in the HTML; only its appearance is animated, so it reads correctly with
 * JavaScript off and to search engines.
 */
export function RevealHeading({ segments, className, style }: {
  segments: Seg[];
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Only animate headings that start below the screen, so nothing flickers.
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal-pending');
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.replace('reveal-pending', 'reveal-run');
      obs.disconnect();
    }, { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <h2 ref={ref} className={className} style={style}>
      {segments.map((seg, i) => (
        <span key={i} style={seg.accent ? { color: '#2B80F0', ...seg.style } : seg.style}>
          {seg.text.split('\n').map((line, j) => (j === 0 ? line : [<br key={j} />, line]))}
        </span>
      ))}
    </h2>
  );
}
