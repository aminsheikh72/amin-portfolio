import { useState, useCallback, useRef, useEffect, memo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SOCIAL = [
  {
    label: 'GitHub',
    url: 'https://github.com/aminsheikh72',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/amin-sheikh-1a885a328/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
]

const ContactSection = memo(function ContactSection() {
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [status, setStatus] = useState(null)
  const secRef  = useRef(null)
  const headRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current,
        { opacity:0, y:30 },
        { opacity:1, y:0, duration:0.8, ease:'power3.out',
          scrollTrigger: { trigger:headRef.current, start:'top 85%' } }
      )
      gsap.fromTo(leftRef.current,
        { opacity:0, x:-50 },
        { opacity:1, x:0, duration:0.85, ease:'power3.out',
          scrollTrigger: { trigger:leftRef.current, start:'top 80%' } }
      )
      gsap.fromTo(rightRef.current,
        { opacity:0, x:50 },
        { opacity:1, x:0, duration:0.85, ease:'power3.out',
          scrollTrigger: { trigger:rightRef.current, start:'top 80%' } }
      )
    }, secRef)
    return () => ctx.revert()
  }, [])

  const change = useCallback(e => setForm(p => ({ ...p, [e.target.name]: e.target.value })), [])

  const submit = useCallback(async e => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name:'', email:'', message:'' })
    setTimeout(() => setStatus(null), 4000)
  }, [])

  return (
    <section id="contact" className="section" ref={secRef}>
      <div className="wrap">
        <div ref={headRef} style={{ textAlign:'center', marginBottom:'4.5rem', opacity:0 }}>
          <div className="label" style={{ justifyContent:'center' }}>Contact</div>
          <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', marginBottom:'1rem' }}>
            Let's <span className="gt-purple">Work Together</span>
          </h2>
          <p style={{ color:'var(--text)', maxWidth:'520px', margin:'0 auto', fontSize:'1.05rem' }}>
            Have a project in mind or want to hire me? I'd love to hear from you.
          </p>
        </div>

        <div className='flex items-center justify-center gap-10 flex-col md:flex-row'>

          {/* LEFT: info */}
          <div ref={leftRef} style={{ opacity:0, display:'flex', flexDirection:'column', gap:'1.25rem' }}>
            {/* availability card */}
            <div style={{ padding:'1.5rem', background:'rgba(16,185,129,0.06)', border:'1px solid rgba(16,185,129,0.2)', borderRadius:18 }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'0.5rem' }}>
                <span style={{ width:10, height:10, borderRadius:'50%', background:'#10b981', display:'inline-block', animation:'pulse 2s infinite' }} />
                <span style={{ fontWeight:700, color:'#10b981', fontFamily:'var(--font-display)' }}>Available for Work</span>
              </div>
              <p style={{ color:'var(--text-m)', fontSize:'0.85rem' }}>Open to full-time roles & internships</p>
            </div>

            {/* contact info */}
            <div className="card" style={{ padding:'1.75rem' }}>
              <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'var(--head)', fontSize:'1rem', marginBottom:'1.25rem' }}>
                Get In Touch
              </h3>

              {[
                { icon:'📧', label:'Email',    val:'aminsheikh9065@gmail.com', href:'mailto:aminsheikh9065@gmail.com' },
                { icon:'📍', label:'Location', val:'Aman Nagar, Sendhwa, India', href:null },
                { icon:'🎓', label:'Education',val:'VIIT Barwani, 2026',          href:null },
              ].map(item => (
                <div key={item.label} style={{ display:'flex', gap:'0.85rem', marginBottom:'1.1rem', alignItems:'flex-start' }}>
                  <div style={{ width:38, height:38, borderRadius:10, background:'rgba(139,92,246,0.1)', border:'1px solid rgba(139,92,246,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', flexShrink:0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:3 }}>{item.label}</div>
                    {item.href
                      ? <a href={item.href} style={{ color:'var(--head)', fontWeight:600, fontSize:'0.88rem', transition:'color 0.2s' }}
                           onMouseEnter={e => e.currentTarget.style.color='var(--p-l)'}
                           onMouseLeave={e => e.currentTarget.style.color='var(--head)'}>{item.val}</a>
                      : <span style={{ color:'var(--head)', fontWeight:600, fontSize:'0.88rem' }}>{item.val}</span>
                    }
                  </div>
                </div>
              ))}

              {/* social links */}
              <div style={{ paddingTop:'1.25rem', borderTop:'1px solid var(--border)' }}>
                <p style={{ fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:'0.85rem' }}>Find Me On</p>
                <div style={{ display:'flex', gap:'0.65rem' }}>
                  {SOCIAL.map(s => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                       className="social-btn" aria-label={`${s.label} profile`}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: form */}
          <div ref={rightRef} style={{ opacity:0 }}>
            <div className="card" style={{ padding:'2.25rem 2.5rem' }}>
              <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'var(--head)', fontSize:'1.15rem', marginBottom:'1.75rem' }}>
                Send a Message ✉️
              </h3>

              <form onSubmit={submit} noValidate>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem' }}>
                  <div>
                    <label htmlFor="c-name" style={{ display:'block', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:8 }}>
                      Your Name
                    </label>
                    <input id="c-name" name="name" type="text" className="inp"
                           value={form.name} onChange={change} placeholder="Amin Sheikh" required autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="c-email" style={{ display:'block', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:8 }}>
                      Email
                    </label>
                    <input id="c-email" name="email" type="email" className="inp"
                           value={form.email} onChange={change} placeholder="you@example.com" required autoComplete="email" />
                  </div>
                </div>

                <div style={{ marginBottom:'1.5rem' }}>
                  <label htmlFor="c-msg" style={{ display:'block', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:8 }}>
                    Message
                  </label>
                  <textarea id="c-msg" name="message" className="inp"
                            value={form.message} onChange={change}
                            placeholder="Tell me about your project or opportunity..."
                            rows={5} required />
                </div>

                <button type="submit" className="btn btn-solid"
                        disabled={status==='sending'}
                        style={{ width:'100%', justifyContent:'center' }}>
                  {status==='sending' ? (
                    <><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{animation:'spin-ring 1s linear infinite'}} aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Sending...</>
                  ) : status==='success' ? (
                    <><span>✓</span> Message Sent!</>
                  ) : (
                    <><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message</>
                  )}
                </button>

                {status==='success' && (
                  <p style={{ textAlign:'center', color:'#10b981', fontWeight:600, fontSize:'0.9rem', marginTop:'1rem' }} role="status" aria-live="polite">
                    ✓ Thanks! I'll get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
})

export default ContactSection
