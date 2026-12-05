import { useEffect, useState } from 'react'
import { stats } from '../data/siteData'
import useReveal from '../hooks/useReveal'

function Counter({ to, run }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!run) return
    const start = performance.now(), dur = 1400
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to])
  return n
}

export default function Stats() {
  const [ref, visible] = useReveal()
  return (
    <section className="stats" ref={ref} aria-label="Statistika">
      <div className="container">
        <div className={`stats__grid reveal ${visible ? 'is-visible' : ''}`}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat__value"><Counter to={s.value} run={visible} />{s.suffix}</div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
