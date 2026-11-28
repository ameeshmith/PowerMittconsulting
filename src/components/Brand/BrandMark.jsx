import { useId } from 'react';

/**
 * The PowerMitt facet: the logo's hexagon cut into three planes, drawn as fine
 * line-work in the logo's navy-to-teal. Used as watermark and loader mark.
 * Decorative only (aria-hidden); never carries meaning on its own.
 */
export default function BrandMark({ className = '', animate = false }) {
  const gid = `bm-${useId().replace(/:/g, '')}`;
  return (
    <svg
      className={`brand-mark ${animate ? 'brand-mark--draw' : ''} ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} x1="20" y1="10" x2="180" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2A5BD7" />
          <stop offset="0.55" stopColor="#0284C7" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gid})`} strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
        {/* outer hexagon */}
        <path pathLength="1" d="M100 10 L178 55 L178 145 L100 190 L22 145 L22 55 Z" />
        {/* three planes meeting at the centre */}
        <path pathLength="1" d="M22 55 L100 100 L178 55" />
        <path pathLength="1" d="M100 100 L100 190" />
        {/* inner facet echoing the logo's folded ribbon */}
        <path pathLength="1" d="M61 77.5 L100 55 L139 77.5 L139 122.5 L100 145 L61 122.5 Z" />
      </g>
    </svg>
  );
}
