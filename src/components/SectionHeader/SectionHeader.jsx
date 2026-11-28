import './SectionHeader.css';

export default function SectionHeader({ title, subtitle, align = 'left', light = false }) {
  return (
    <div className={`section-header section-header--${align} ${light ? 'section-header--light' : ''}`}>
      <h2 className="section-header__title" data-reveal="up">{title}</h2>
      {subtitle && <p className="section-header__subtitle" data-reveal="up" style={{ '--reveal-delay': '100ms' }}>{subtitle}</p>}
    </div>
  );
}
