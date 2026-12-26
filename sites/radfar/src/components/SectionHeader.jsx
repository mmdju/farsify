/** Section eyebrow: bold label + accent dot + fading rule. Used on every section. */
export function SectionHeader({ id, label }) {
  return (
    <div className="section-header">
      <div className="section-header__inner">
        <h2 className="section-header__label" id={id}>
          {label}
        </h2>
        <span className="section-header__line" aria-hidden="true"></span>
      </div>
    </div>
  );
}
