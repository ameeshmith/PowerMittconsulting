import { useRef, useCallback, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck } from 'lucide-react';
import { getAssetUrl } from '../../utils/assetPath';
import InteractiveGridCanvas from '../UI/InteractiveGridCanvas';
import './Hero.css';

// Lazy-load Three.js Nebula canvas so the ~530kB 3D library is only fetched when needed on landing page (Issue #38)
const NebulaHeroCanvas = lazy(() => import('../UI/NebulaHeroCanvas'));

export default function Hero({
  title,
  subtitle,
  primaryCTA,
  primaryLink = '/services',
  secondaryCTA,
  secondaryLink = '/projects',
  stats,
  bgImage,
  showFounderNote = false,
  variant = 'default',
  useNebula
}) {
  const isAbout = variant === 'about';
  const isCompact = variant === 'compact' || variant === 'service' || variant === 'industry';
  const hasNebula = useNebula === true;
  const isSOEHeader = isCompact && !isAbout;
  const defaultBg = isCompact ? '/assets/images/hero-about.jpg' : '/assets/images/hero-modern-skyline.jpg';
  const imageUrl = getAssetUrl(bgImage || defaultBg);
  const heroRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroRef.current.style.setProperty('--hero-mouse-x', `${x}px`);
    heroRef.current.style.setProperty('--hero-mouse-y', `${y}px`);
  }, []);

  // Track global cursor coordinates for ambient spotlight follower
  useEffect(() => {
    // Inner-page headers never rendered this before the hooks moved above the early return.
    if (hasNebula || isSOEHeader) return undefined;
    const handleGlobalMouseMove = (e) => {
      document.documentElement.style.setProperty('--global-mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--global-mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [hasNebula, isSOEHeader]);

  // If subpage (not home, not about), render the atmospheric Services main page header style
  if (isSOEHeader) {
    return (
      <section className="hero-soe-section" aria-label={typeof title === 'string' ? title : 'Page Header'}>
        <div className="hero-soe-media" aria-hidden="true">
          <div
            className="hero-soe-bg"
            data-parallax="0.16"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
        </div>
        <div className="hero-soe-bg-overlay" aria-hidden="true" />

        <div className="container relative z-10">
          <div className="hero-soe-header">
            <span className="brand-rule" data-reveal="draw" aria-hidden="true" />
            <h1 className="hero-soe-title" data-reveal="up" style={{ '--reveal-delay': '80ms' }}>{title}</h1>
            {subtitle && (
              <p className="hero-soe-subtitle" data-reveal="up" style={{ '--reveal-delay': '140ms' }}>
                {subtitle}
              </p>
            )}
            {(primaryCTA || secondaryCTA) && (
              <div className="hero-soe-actions" data-reveal="up" style={{ '--reveal-delay': '260ms' }}>
                {primaryCTA && (
                  <Link to={primaryLink} className="hero-modern__btn-primary">
                    {primaryCTA} <ArrowRight size={15} />
                  </Link>
                )}
                {secondaryCTA && (
                  <Link to={secondaryLink} className="hero-modern__btn-secondary">
                    {secondaryCTA}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className={`hero-modern ${isCompact ? 'hero-modern--compact' : 'hero-modern--editorial'} ${hasNebula ? 'hero-modern--nebula' : ''}`}
      style={hasNebula ? { backgroundColor: '#09090b' } : undefined}
    >
      {!hasNebula && (
        <div className="hero-modern__media" aria-hidden="true">
          <div
            className="hero-modern__bg"
            data-parallax="0.14"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
        </div>
      )}
      {/* Dynamic Background: WebGL Nebula on Landing Page, clean photo overlay otherwise */}
      {hasNebula ? (
        <Suspense fallback={null}>
          <NebulaHeroCanvas />
        </Suspense>
      ) : (
        <div className="hero-modern__overlay" />
      )}

      <div className="container hero-modern__container">
        <div className="hero-modern__center-wrap">
          <h1 className="hero-modern__title" data-reveal="up">
            {title || (
              <>
                Where Power <br />
                Meets Precision
              </>
            )}
          </h1>

          {/* Sequence Item 3: Statistics bar directly below title with no big gaps */}
          {stats && stats.length > 0 && (
            <div className="hero-modern__stats-bar" data-reveal="up" style={{ '--reveal-delay': '160ms' }}>
              <div className="hero-modern__stats-inner">
                {stats.map((stat, i) => (
                  <div key={i} className="hero-modern__stat-item">
                    <span className="hero-modern__stat-value">{stat.value}</span>
                    <span className="hero-modern__stat-label">{stat.label}</span>
                    {stat.subtext && <span className="hero-modern__stat-sub">{stat.subtext}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sequence Item 4: Subtitle & Action buttons on the right */}
          {(subtitle || primaryCTA || secondaryCTA) && (
            <div className="hero-modern__bottom-row" data-reveal="up" style={{ '--reveal-delay': '300ms' }}>
              {subtitle && (
                <p className="hero-modern__subtitle">
                  {subtitle}
                </p>
              )}

              {(primaryCTA || secondaryCTA) && (
                <div className="hero-modern__actions">
                  {primaryCTA && (
                    <Link to={primaryLink} className="hero-modern__btn-primary">
                      {primaryCTA} <ArrowRight size={15} />
                    </Link>
                  )}
                  {secondaryCTA && (
                    <Link to={secondaryLink} className="hero-modern__btn-secondary">
                      {secondaryCTA}
                    </Link>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Founder Authority Note if requested */}
          {showFounderNote && (
            <div className="hero-modern__founder-card">
              <div className="hero-modern__founder-icon">
                <picture>
                  <source srcSet={getAssetUrl('/assets/images/team/dinesh-mithanthaya.webp')} type="image/webp" />
                  <img
                    src={getAssetUrl('/assets/images/team/dinesh-mithanthaya.jpg')}
                    alt="Dinesh Mithanthaya"
                    className="hero-modern__founder-avatar"
                    width="52"
                    height="52"
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="hero-modern__founder-info">
                <span className="hero-modern__founder-tag">Principal Power Engineer</span>
                <h4 className="hero-modern__founder-name">Dinesh Mithanthaya</h4>
                <p className="hero-modern__founder-desc">
                  20+ years specialist leadership across Australian power systems, mining, and heavy grid integration.
                </p>
                <Link to="/about" className="hero-modern__founder-link">
                  Read Founder Profile <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
