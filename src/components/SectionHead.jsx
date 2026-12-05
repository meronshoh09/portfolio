export default function SectionHead({ eyebrow, title, center = true }) {
  return (
    <div className={`section-head ${center ? 'is-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <span className="gold-line" aria-hidden="true" />
    </div>
  )
}
