import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { industries } from '../../data/industries';
import { projects } from '../../data/projects';
import { getAssetUrl } from '../../utils/assetPath';
import './IndustryStory.css';

/**
 * Shared body for the four industry pages. All words come from the page that
 * mounts it (and from the existing industries / projects data); this component
 * only stages them: statement lead, sticky heading, photo band, ruled
 * specialisations, related projects, and a next-sector ending.
 */
export default function IndustryStory({
  slug,
  heading,
  paragraphs,
  listTitle,
  items,
  bandImage,
  projectIds = [],
}) {
  const [lead, ...rest] = paragraphs;
  const related = projectIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const index = industries.findIndex((i) => i.slug === slug);
  const next = industries[(index + 1) % industries.length];

  return (
    <>
      {/* 1. Statement: sticky headline left, lead + body right */}
      <section className="istory-intro">
        <div className="container">
          <div className="istory-intro__grid">
            <div className="istory-intro__head">
              <h2 className="istory-intro__title" data-reveal="up">{heading}</h2>
              <hr className="divider" data-reveal="draw" />
            </div>
            <div className="istory-intro__body">
              <p className="istory-intro__lead" data-reveal="up">{lead}</p>
              {rest.map((text, i) => (
                <p key={i} data-reveal="up" style={{ '--reveal-delay': `${(i + 1) * 90}ms` }}>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Photo band: a second photograph that drifts against the scroll */}
      {bandImage && (
        <div className="istory-band" aria-hidden="true">
          <div
            className="istory-band__img"
            data-parallax="0.1"
            data-parallax-center
            style={{ backgroundImage: `url(${getAssetUrl(bandImage)})` }}
          />
        </div>
      )}

      {/* 3. Specialisations as a ruled list */}
      <section className="istory-spec">
        <div className="container">
          <div className="istory-spec__grid">
            <h3 className="istory-spec__title" data-reveal="up">{listTitle}</h3>
            <ul className="istory-spec__list" data-reveal="stagger">
              {items.map((item) => (
                <li key={item} className="istory-spec__row">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Related projects, straight from the Projects data */}
      {related.length > 0 && (
        <section className="istory-work">
          <div className="container">
            <h3 className="istory-work__title" data-reveal="up">Related projects</h3>
            <div className={`istory-work__grid ${related.length === 1 ? 'istory-work__grid--single' : ''}`} data-reveal="stagger">
              {related.map((p) => (
                <Link key={p.id} to="/projects" className="istory-work__card">
                  <div className="istory-work__media">
                    <img src={getAssetUrl(p.image)} alt={p.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="istory-work__text">
                    <span className="istory-work__meta">{p.industry}</span>
                    <h4>{p.title}</h4>
                    <span className="istory-work__more">
                      View on Projects <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Next sector: the page ends by pointing somewhere */}
      <section className="istory-next" aria-label="Next sector">
        <Link to={next.slug} className="istory-next__link">
          <div
            className="istory-next__img"
            style={{ backgroundImage: `url(${getAssetUrl(next.bgImage)})` }}
            aria-hidden="true"
          />
          <div className="container istory-next__inner">
            <span className="istory-next__label">Next sector</span>
            <span className="istory-next__title">
              {next.title} <ArrowRight className="istory-next__arrow" size={40} strokeWidth={1.5} />
            </span>
            <span className="istory-next__blurb">{next.shortDescription}</span>
          </div>
        </Link>
      </section>
    </>
  );
}
