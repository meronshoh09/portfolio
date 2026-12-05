import { useEffect, useState } from 'react'
import { nav, links } from '../data/siteData'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Faol bo'limni belgilash
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    nav.forEach(({ id }) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo" onClick={(e) => go(e, 'home')} aria-label="Bosh sahifa">
          <span className="navbar__mono">A</span>
          <span className="navbar__name">Abdulbosit</span>
        </a>

        <nav className={`navbar__menu ${open ? 'is-open' : ''}`} aria-label="Asosiy menyu">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={active === n.id ? 'is-active' : ''}>
              {n.label}
            </a>
          ))}
          <a className="btn btn--gold btn--sm navbar__cta" href={`#contact`} onClick={(e) => go(e, 'contact')}>Bog'lanish</a>
        </nav>

        <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menyuni ochish" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
