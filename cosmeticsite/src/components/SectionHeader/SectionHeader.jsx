import './SectionHeader.css';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}) {
  return (
    <div
      className={`section-header section-header--${align} ${
        dark ? 'section-header--dark' : ''
      }`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="display-title section-header__title">{title}</h2>
      {description && <p className="section-header__desc">{description}</p>}
    </div>
  );
}

