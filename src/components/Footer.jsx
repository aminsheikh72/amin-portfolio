import { memo } from 'react'

const Footer = memo(function Footer() {
  const LINKS = ['About','Skills','Experience','Projects','Contact']
  const go = href => document.querySelector('#'+href.toLowerCase())?.scrollIntoView({ behavior:'smooth' })

  return (
    <footer style={{ background:'var(--bg)', borderTop:'1px solid var(--border)', padding:'3rem 0 2rem' }}>
      <div className="wrap">
        {/* top row */}
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:'2rem', marginBottom:'2.5rem' }}>
          {/* logo */}
          <a href="#hero" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}
             style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.5rem', color:'var(--head)' }}>
            <span style={{ color:'var(--p)' }}>&lt;</span>Amin<span style={{ color:'var(--p)' }}>/&gt;</span>
          </a>

          {/* nav links */}
          <nav aria-label="Footer navigation">
            <ul style={{ listStyle:'none', display:'flex', flexWrap:'wrap', gap:'2rem', margin:0, padding:0 }}>
              {LINKS.map(l => (
                <li key={l}>
                  <button onClick={()=>go(l)}
                          style={{ background:'none', border:'none', cursor:'none', color:'var(--text-m)',
                                   fontSize:'0.88rem', fontWeight:500, transition:'color 0.2s' }}
                          onMouseEnter={e=>e.currentTarget.style.color='var(--head)'}
                          onMouseLeave={e=>e.currentTarget.style.color='var(--text-m)'}>
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* back to top */}
          <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
                  style={{ display:'flex', alignItems:'center', gap:8, background:'none', border:'none',
                           cursor:'none', color:'var(--text-m)', fontSize:'0.85rem', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='var(--p-l)'}
                  onMouseLeave={e=>e.currentTarget.style.color='var(--text-m)'}>
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
          </button>
        </div>

        {/* divider */}
        <div style={{ height:1, background:'linear-gradient(to right, transparent, rgba(139,92,246,0.25), transparent)', marginBottom:'1.5rem' }} />

        {/* bottom row */}
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:'1rem' }}>
          <p style={{ color:'var(--text-m)', fontSize:'0.84rem' }}>
            © {new Date().getFullYear()} <strong style={{ color:'var(--text)' }}>Amin Sheikh</strong>. All rights reserved.
          </p>
          <p style={{ color:'var(--text-m)', fontSize:'0.84rem' }}>
            Built with <span style={{ color:'var(--p-l)' }}>React 19</span> + <span style={{ color:'var(--p-l)' }}>GSAP</span> + <span style={{ color:'var(--p-l)' }}>Tailwind CSS</span> ❤️
          </p>
        </div>
      </div>
    </footer>
  )
})

export default Footer
