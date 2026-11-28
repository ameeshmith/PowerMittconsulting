import { useEffect, useMemo, useRef } from 'react';

/**
 * A statement paragraph that lights up word by word as it scrolls through the
 * viewport. The full text is always in the DOM; opacity is driven by one CSS
 * variable, and without JS or with reduced motion every word is fully visible.
 */
export default function ReadLead({ text, className = '' }) {
  const ref = useRef(null);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return undefined;

    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      // 0 when the paragraph enters at 85% of the viewport, 1 once it has crossed ~45%.
      const p = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.4)));
      el.style.setProperty('--read', (p * (words.length + 2)).toFixed(2));
    };
    const request = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [words.length]);

  return (
    <p ref={ref} className={`read-lead ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="read-lead__w" style={{ '--i': i }}>
          {word}{' '}
        </span>
      ))}
    </p>
  );
}
