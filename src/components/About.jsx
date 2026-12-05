import { about, person } from '../data/siteData'
import SectionHead from './SectionHead'
import useReveal from '../hooks/useReveal'

export default function About() {
  const [ref, visible] = useReveal()
  return (
    <section id="about" className="section section--alt">
      <div className={`container about reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
        <div className="about__photo">
          <div className="photo-frame photo-frame--alt">
            <img src={person.aboutImage} alt="Abdulbosit ish jarayonida" width="800" height="1000" loading="lazy" />
          </div>
        </div>
        <div className="about__text">
          <SectionHead eyebrow="About Me" title={about.title} center={false} />
          <p className="about__lead">{about.text}</p>
          <ul className="chips">
            {about.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
