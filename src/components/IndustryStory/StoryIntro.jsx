import ReadLead from './ReadLead';
import './IndustryStory.css';

/**
 * Shared intro: sticky headline on the left, scroll-read lead paragraph and
 * body on the right. Optional `also` adds one short line for items that a
 * page's cards below do not already cover.
 */
export default function StoryIntro({ heading, paragraphs, also }) {
  const [lead, ...rest] = paragraphs;
  return (
    <section className="istory-intro">
      <div className="container">
        <div className="istory-intro__grid">
          <div className="istory-intro__head">
            <h2 className="istory-intro__title" data-reveal="up">{heading}</h2>
            <hr className="divider" data-reveal="draw" />
          </div>
          <div className="istory-intro__body">
            <ReadLead className="istory-intro__lead" text={lead} />
            {rest.map((text, i) => (
              <p key={i} data-reveal="up" style={{ '--reveal-delay': `${(i + 1) * 90}ms` }}>
                {text}
              </p>
            ))}
            {also && also.items.length > 0 && (
              <p className="istory-intro__also" data-reveal="up" style={{ '--reveal-delay': `${(rest.length + 1) * 90}ms` }}>
                <strong>{also.label}:</strong> {also.items.join(', ')}.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
