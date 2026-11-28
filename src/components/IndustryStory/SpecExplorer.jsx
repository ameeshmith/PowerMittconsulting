import { useEffect, useId, useRef, useState } from 'react';
import {
  Zap, Factory, Wrench, Settings, Shield, Leaf, CircuitBoard, Gauge, Sun,
  Cable, Cpu, Battery, Wind, Flame, Building2, HardHat,
} from 'lucide-react';

const ICONS = {
  Zap, Factory, Wrench, Settings, Shield, Leaf, CircuitBoard, Gauge, Sun,
  Cable, Cpu, Battery, Wind, Flame, Building2, HardHat,
};

// Diagram space. Height is fixed in CSS (340px) so vertical units are real pixels;
// horizontal units stretch with the container.
const W = 1200;
const H = 340;
const BUS = 170;
const UP = 62;
const DOWN = 278;
const R = 26;

/**
 * Specialisations as a single-line diagram: a bus bar with each specialisation
 * hanging off it as a node. Hover, focus or tap a node and the circuit energises
 * along the path to it. Cycles on its own until the visitor interacts.
 * On phones the diagram collapses to the same buttons as a plain list.
 */
export default function SpecExplorer({ title, items }) {
  const n = items.length;
  const gid = `sx-${useId().replace(/:/g, '')}`;
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 3400);
    return () => clearInterval(id);
  }, [auto, inView, n]);

  const pick = (i) => {
    setActive(i);
    setAuto(false);
  };

  const pts = items.map((_, i) => {
    const up = i % 2 === 0;
    const x = (W / n) * (i + 0.5);
    return { x, y: up ? UP : DOWN, edge: up ? UP + R : DOWN - R };
  });
  const a = pts[active];

  return (
    <section className="sx" ref={rootRef} aria-label={title}>
      <div className="container">
        <span className="brand-rule" data-reveal="draw" aria-hidden="true" />
        <h3 className="sx__title" data-reveal="up">{title}</h3>

        <div className="sx__diagram" data-reveal="fade">
          {['tl', 'tr', 'bl', 'br'].map((c) => (
            <i key={c} className={`sx__corner sx__corner--${c}`} aria-hidden="true" />
          ))}
          <svg className="sx__lines" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
                <stop offset="0" stopColor="#2A5BD7" />
                <stop offset="0.6" stopColor="#38BDF8" />
                <stop offset="1" stopColor="#2DD4BF" />
              </linearGradient>
            </defs>
            <g className="sx__base">
              <path d={`M0 ${BUS} H${W}`} />
              {pts.map((p, i) => (
                <path key={i} d={`M${p.x} ${BUS} V${p.edge}`} />
              ))}
            </g>
            <path
              key={active}
              className="sx__live"
              pathLength="1"
              d={`M0 ${BUS} H${a.x} V${a.edge}`}
              stroke={`url(#${gid})`}
            />
          </svg>

          {pts.map((p, i) => (
            <span
              key={`d${i}`}
              className={`sx__dot ${i === active ? 'is-active' : ''}`}
              style={{ left: `${(p.x / W) * 100}%`, top: `${(BUS / H) * 100}%` }}
              aria-hidden="true"
            />
          ))}

          {items.map((item, i) => {
            const Icon = ICONS[item.icon] || Zap;
            const p = pts[i];
            const flip = p.x / W > 0.88; // only the last node would overflow the right edge
            return (
              <button
                key={item.label}
                type="button"
                className={`sx__node ${i === active ? 'is-active' : ''} ${flip ? 'sx__node--flip' : ''}`}
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                aria-pressed={i === active}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
              >
                <span className="sx__icon"><Icon size={22} strokeWidth={1.6} /></span>
                <span className="sx__label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
