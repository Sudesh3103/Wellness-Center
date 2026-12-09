import { useEffect, useState } from 'react'
import { CalendarCheck, Leaf, Menu, X } from 'lucide-react'

const links = ['Home', 'About Us', 'Treatments', 'Our Doctors', 'Weight Management', 'Contact']
const ids = ['top', 'about', 'treatments', 'doctor', 'treatments', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', f); f()
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="logo">
        <Leaf className="logo-leaf" size={42} strokeWidth={1.5} />
        <span><b>Ayurveda</b><small>Fitness & Wellness Center</small></span>
      </a>
      <nav className={`links ${open ? 'open' : ''}`}>
        {links.map((l, i) => (
          <a key={l} href={`#${ids[i]}`} className={active === i ? 'active' : ''}
             onClick={() => { setActive(i); setOpen(false) }}>{l}</a>
        ))}
      </nav>
      <a href="#contact" className="btn btn-solid nav-cta"><CalendarCheck size={18} /> Book Appointment</a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
    </header>
  )
}
