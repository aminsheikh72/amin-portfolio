import { useState, useEffect, memo } from 'react'

const LINKS = [
  { label: 'About',      href: '#about'      },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Contact',    href: '#contact'    },
]

const Navbar = memo(function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [active,      setActive]      = useState('')
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    document.querySelectorAll('section[id]').forEach(s => obs.observe(s))

    return () => { window.removeEventListener('scroll', onScroll); obs.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const go = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap flex items-center justify-between">

          {/* Logo */}
          <a href="#hero" onClick={e => { e.preventDefault(); go('#hero') }}
             style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--head)' }}>
            <span style={{ color: 'var(--p)' }}>&lt;</span>Amin<span style={{ color: 'var(--p)' }}>/&gt;</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-9" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {LINKS.map(l => (
              <li key={l.href}>
                <a href={l.href} onClick={e => { e.preventDefault(); go(l.href) }}
                   className={`nav-link ${active === l.href ? 'active' : ''}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a href="#contact" onClick={e => { e.preventDefault(); go('#contact') }}
             className="btn btn-solid hidden md:inline-flex"
             style={{ padding: '0.55rem 1.5rem', fontSize: '0.85rem' }}>
            Hire Me ✦
          </a>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(o => !o)}
                  className="md:hidden flex flex-col gap-1.5 p-2"
                  style={{ background: 'none', border: 'none', cursor: 'none' }}
                  aria-label="Toggle menu">
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:'block', width:24, height:2,
                background:'var(--head)', borderRadius:2,
                transition: 'all 0.3s',
                transform: mobileOpen
                  ? i===0 ? 'rotate(45deg) translate(3px,3px)'
                  : i===1 ? 'scaleX(0)'
                  : 'rotate(-45deg) translate(3px,-3px)'
                  : 'none',
                opacity: mobileOpen && i===1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {LINKS.map(l => (
          <a key={l.href} href={l.href}
             onClick={e => { e.preventDefault(); go(l.href) }}
             className="nav-link"
             style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'2.2rem' }}>
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={e => { e.preventDefault(); go('#contact') }}
           className="btn btn-solid mt-4">Hire Me ✦</a>
      </div>
    </>
  )
})

export default Navbar
