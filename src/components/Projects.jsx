import { projects } from '../data/siteData'
import SectionHead from './SectionHead'
import useReveal from '../hooks/useReveal'

export default function Projects() {
  const [ref, visible] = useReveal(0.1)
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead eyebrow="Projects & Experience" title="Mening ishlarim" />
        <div className={`gallery reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
          {projects.map((p, i) => (
            <figure className="project" key={p.title + i} style={{ '--i': i }}>
              <div className="project__img">
                <img src={p.image} alt={p.title} width="800" height="600" loading="lazy" />
              </div>
              <figcaption className="project__body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
