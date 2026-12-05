import { services } from '../data/siteData'
import { ServiceIcon } from './Icons'
import SectionHead from './SectionHead'
import useReveal from '../hooks/useReveal'

export default function Services() {
  const [ref, visible] = useReveal(0.1)
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHead eyebrow="What I Do" title="Men nimalar qilaman?" />
        <div className={`cards reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
          {services.map((s, i) => (
            <article className="card" key={s.title} style={{ '--i': i }}>
              <span className="card__num">0{i + 1}</span>
              <div className="card__icon"><ServiceIcon name={s.icon} /></div>
              <h3 className="card__title">{s.title}</h3>
              <p className="card__text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
