import { useEffect, useState } from 'react'
import { Menu as Burger, X } from 'lucide-react'
import { nav, site } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40)
      const line = window.innerHeight * 0.35
      let current = 'home'
      for (const [id] of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1081px)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={`nav ${solid || open ? 'nav--solid' : ''}`}>
      <div className="wrap nav__bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">S</span>
          {site.name}
        </a>
        <nav id="primary-nav" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#reservations" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>Book a Table</a>
        </nav>
        <button type="button" className="nav__toggle" aria-expanded={open} aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Burger />}
        </button>
      </div>
    </header>
  )
}
