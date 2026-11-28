import { useEffect } from 'react';
import './Motion.css';

/**
 * Site-wide scroll motion.
 *
 * Opt-in through markup, never by guessing:
 *   data-reveal            fade + rise as the element enters the viewport
 *   data-reveal="fade"     opacity only
 *   data-reveal="wipe"     clip-path wipe (images / media frames)
 *   data-reveal="stagger"  children rise in sequence
 *   data-parallax="0.12"   element drifts against scroll (hero photo layers)
 *
 * Content is only hidden once <html> carries .motion-ready, which this component
 * adds at runtime. Prerendered and no-JS HTML therefore always shows everything.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!('IntersectionObserver' in window)) return undefined;
    root.classList.add('motion-ready');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('is-revealed');
          io.unobserve(el);
          // After the entrance (incl. stagger delays) finishes, release transitions.
          const kids = el.dataset.reveal === 'stagger' ? el.children.length : 0;
          window.setTimeout(() => el.classList.add('is-settled'), 1700 + kids * 70);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    const observed = new WeakSet();
    let parallaxEls = [];

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        if (el.dataset.reveal === 'stagger') {
          Array.from(el.children).forEach((child, i) => child.style.setProperty('--reveal-i', String(i)));
        }
        io.observe(el);
      });
      parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
      requestParallax();
    };

    // Parallax: one rAF per scroll frame, transform only, skipped off-screen.
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (reduceQuery.matches) return;
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const frame = el.parentElement;
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const speed = parseFloat(el.dataset.parallax) || 0.12;
        // Default: measured from the top edge (heroes that start at the page top).
        // data-parallax-center: measured from the viewport centre (mid-page bands),
        // so travel is symmetrical as the band crosses the screen.
        const delta = el.hasAttribute('data-parallax-center')
          ? rect.top + rect.height / 2 - vh / 2
          : rect.top;
        el.style.setProperty('--parallax-y', `${(-delta * speed).toFixed(1)}px`);
      });
    };
    function requestParallax() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateParallax);
    }

    let scanQueued = false;
    const queueScan = () => {
      if (scanQueued) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
      });
    };

    scan();
    const mo = new MutationObserver(queueScan);
    mo.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', requestParallax);
      window.removeEventListener('resize', requestParallax);
      root.classList.remove('motion-ready');
    };
  }, []);

  return null;
}
