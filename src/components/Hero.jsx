import { person } from '../data/siteData'
import { ArrowIcon } from './Icons'

export default function Hero() {
  const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="eyebrow hero__rise" style={{ '--d': '0.1s' }}>{person.name}</p>
          <p className="hero__roles hero__rise" style={{ '--d': '0.2s' }}>
            {person.roles.map((r, i) => (<span key={r}>{r}{i < person.roles.length - 1 && <i> • </i>}</span>))}
          </p>
          <h1 className="hero__title hero__rise" style={{ '--d': '0.35s' }}>
            Coffee is not just a drink, <em>it's a culture.</em>
          </h1>
          <p className="hero__intro hero__rise" style={{ '--d': '0.5s' }}>{person.intro}</p>
          <div className="hero__actions hero__rise" style={{ '--d': '0.65s' }}>
            <a href="#services" className="btn btn--gold" onClick={(e) => go(e, 'services')}>Xizmatlarim <ArrowIcon /></a>
            <a href="#contact" className="btn btn--ghost" onClick={(e) => go(e, 'contact')}>Men bilan bog'lanish</a>
          </div>
        </div>

        <div className="hero__photo hero__rise" style={{ '--d': '0.4s' }}>
          <div className="photo-frame">
            <img src={person.heroImage} alt="Axadov Abdulbosit — professional barista" width="800" height="1000" fetchPriority="high" />
          </div>
          <span className="hero__badge">Specialty Coffee</span>
        </div>
      </div>
    </section>
  )
}
