import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#values' },
  { label: 'Careers', href: '#timeline' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [activeNav, setActiveNav] = useState('')

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40)
      const sections = document.querySelectorAll('section[id], footer[id]')
      let current = ''
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id
      })
      setActiveNav(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function handleAnchor(e, href) {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  function toggleMenu() {
    setMenuOpen(prev => !prev)
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <a href="#home" className="nav-logo" onClick={e => handleAnchor(e, '#home')}>
          <div className="logo-icon">V</div>
          <span className="logo-text">VIGASI</span>
        </a>

        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className={activeNav === item.href.slice(1) ? 'active' : ''}
                onClick={e => handleAnchor(e, item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="btn-signin">Sign In</button>
          <button className="btn-primary"><span>Get Started</span></button>
        </div>

        <button
          className="hamburger"
          id="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
          <span style={{ opacity: menuOpen ? '0' : '1' }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobileMenu">
        {navItems.map(item => (
          <a
            key={item.href}
            href={item.href}
            onClick={e => handleAnchor(e, item.href)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  )
}
