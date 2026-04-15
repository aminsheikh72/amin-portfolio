import { memo, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import profileImg from '../assets/profile.png'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { num: '6+',  label: 'Months Experience', color: 'var(--p)' },
  { num: '3',   label: 'Live Projects',      color: 'var(--b)' },
  { num: '20+', label: 'Technologies',       color: 'var(--c)' },
  { num: '∞',   label: 'Lines of Code',      color: 'var(--g)' },
]

const INFO = [
  {
    label: 'Education',
    val: 'VIIT Barwani — Graduating May/June 2026',
    icon: '🎓',
  },
  {
    label: 'Location',
    val: 'Aman Nagar, Sendhwa, India',
    icon: '📍',
  },
  {
    label: 'Status',
    val: 'Open to work & internships',
    icon: '✅',
    live: true,
  },
]

function StatCard({ num, label, color }) {
  return (
    <div className="stat-card">
      <div className="stat-num" style={{
        background: `linear-gradient(135deg, ${color}, white)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>{num}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

const AboutSection = memo(function AboutSection() {
  const secRef  = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { opacity:0, x:-50 },
        { opacity:1, x:0, duration:0.9, ease:'power3.out',
          scrollTrigger: { trigger: secRef.current, start:'top 80%', toggleActions:'play none none none' } }
      )
      gsap.fromTo(Array.from(rightRef.current.children),
        { opacity:0, y:40 },
        { opacity:1, y:0, duration:0.7, ease:'power3.out', stagger:0.12,
          scrollTrigger: { trigger: secRef.current, start:'top 75%', toggleActions:'play none none none' } }
      )
    }, secRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section" ref={secRef}>
      <div className="divider" style={{ marginBottom:'0px', position:'absolute', top:0, left:'5%', right:'5%' }} />

      <div className="wrap">
        {/* header */}
        <div style={{ textAlign:'center', marginBottom:'4.5rem' }}>
          <div className="label" style={{ justifyContent:'center' }}>About Me</div>
          <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', marginBottom:'1rem' }}>
            The Person Behind The{' '}
            <span className="gt-purple">Code</span>
          </h2>
          <p style={{ color:'var(--text)', maxWidth:'520px', margin:'0 auto', fontSize:'1.05rem' }}>
            A developer who cares about both craft and impact.
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'start' }}>

          {/* ── LEFT: Card ── */}
          <div ref={leftRef} style={{ opacity:0 }}>
            <div className="card" style={{ padding:'2.5rem' }}>
              {/* avatar + name */}
              <div style={{ display:'flex', alignItems:'center', gap:'1.25rem', marginBottom:'2rem' }}>
                <div style={{ position:'relative', width:'80px', height:'80px', flexShrink:0 }}>
                  <div style={{
                    position:'absolute', inset:'-3px', borderRadius:'50%',
                    background:'conic-gradient(from 0deg, var(--p), var(--b), var(--c), var(--p))',
                    animation:'spin-ring 6s linear infinite',
                  }} />
                  <div style={{ position:'absolute', inset:'3px', borderRadius:'50%', overflow:'hidden', background:'var(--surface)' }}>
                    <img src={profileImg} alt="Amin Sheikh" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                  </div>
                </div>
                <div>
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', fontWeight:700, color:'var(--head)', marginBottom:'3px' }}>Amin Sheikh</h3>
                  <span className="gt-purple" style={{ fontWeight:600, fontSize:'0.9rem' }}>Full Stack & App Developer</span>
                </div>
              </div>

              {/* bio */}
              <p style={{ color:'var(--text)', lineHeight:1.85, marginBottom:'1.75rem', fontSize:'0.98rem' }}>
                Passionate Full Stack Developer and App Developer with{' '}
                <strong style={{ color:'var(--head)' }}>6 months of internship experience</strong>, focused on
                building scalable and modern applications. I love turning complex problems into clean,
                beautiful solutions — whether it's a luxury e-commerce store or a logistics platform.
              </p>

              {/* info rows */}
              <div style={{ display:'flex', flexDirection:'column', gap:'1rem', marginBottom:'2rem' }}>
                {INFO.map(item => (
                  <div key={item.label} style={{ display:'flex', alignItems:'center', gap:'0.9rem', padding:'0.9rem 1.1rem', background:'rgba(139,92,246,0.05)', border:'1px solid rgba(139,92,246,0.12)', borderRadius:'12px' }}>
                    <span style={{ fontSize:'1.2rem' }}>{item.icon}</span>
                    <div>
                      <div style={{ fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:'2px' }}>{item.label}</div>
                      <div style={{ fontSize:'0.9rem', fontWeight:600, color:'var(--head)', display:'flex', alignItems:'center', gap:'8px' }}>
                        {item.val}
                        {item.live && <span style={{ width:7,height:7,borderRadius:'50%',background:'var(--g)',display:'inline-block',animation:'pulse 2s infinite' }} />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* download CV button */}
              <button className="btn btn-solid" style={{ width:'100%', justifyContent:'center' }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Get In Touch
              </button>
            </div>

            {/* quote */}
            <div style={{ marginTop:'1.5rem', padding:'1.5rem', background:'rgba(139,92,246,0.06)', border:'1px solid rgba(139,92,246,0.15)', borderRadius:'16px', borderLeft:'3px solid var(--p)' }}>
              <p style={{ color:'var(--text)', fontStyle:'italic', lineHeight:1.8, fontSize:'0.95rem' }}>
                "Clean code is not written by following a set of rules. It is written by a craftsman who cares."
              </p>
              <p style={{ color:'var(--p-l)', fontWeight:600, fontSize:'0.85rem', marginTop:'0.6rem' }}>— Robert C. Martin</p>
            </div>
          </div>

          {/* ── RIGHT: Stats + skills teaser ── */}
          <div ref={rightRef} style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
            {/* stats grid */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              {STATS.map(s => <StatCard key={s.label} {...s} />)}
            </div>

            {/* what I do */}
            <div className="card" style={{ padding:'2rem' }}>
              <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'var(--head)', fontSize:'1.1rem', marginBottom:'1.25rem' }}>
                What I Do
              </h3>
              {[
                { icon:'🌐', title:'Full Stack Web Dev',    desc:'Next.js, React, Node.js, MongoDB — end-to-end.' },
                { icon:'📱', title:'React Native Apps',     desc:'Cross-platform mobile apps with great UX.' },
                { icon:'⚡', title:'Performance & SEO',     desc:'Optimized builds, Lighthouse 90+, server-side rendering.' },
                { icon:'🔁', title:'CI/CD & DevOps',        desc:'GitHub Actions, Docker, automated deployment pipelines.' },
              ].map(item => (
                <div key={item.title} style={{ display:'flex', gap:'1rem', marginBottom:'1.25rem', alignItems:'flex-start' }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:'rgba(139,92,246,0.12)', border:'1px solid rgba(139,92,246,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.15rem', flexShrink:0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight:700, color:'var(--head)', fontSize:'0.95rem', marginBottom:'2px', fontFamily:'var(--font-display)' }}>{item.title}</div>
                    <div style={{ color:'var(--text-m)', fontSize:'0.84rem', lineHeight:1.6 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="divider" style={{ marginTop:'0px', position:'absolute', bottom:0, left:'5%', right:'5%' }} />
    </section>
  )
})

export default AboutSection
