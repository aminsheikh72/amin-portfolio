import { memo, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EXP = [
  {
    role:     'Full Stack Developer',
    company:  'Aimfortech LLP',
    period:   'Mar 2025 – Present',
    duration: '1 Year+',
    type:     'Full-time',
    color:    '#3b82f6',
    summary:  'Developing and maintaining full-stack web applications using modern technologies. Focusing on building scalable, high-performance solutions and improving user experiences.',
    projects: [],
  },
  {
    role:     'Full Stack Developer Intern',
    company:  'Tech Internship Program',
    period:   'Oct 2024 – Mar 2025',
    duration: '6 Months',
    type:     'Internship',
    color:    '#8b5cf6',
    summary:  'Built production-grade full-stack web applications serving real users. Worked across the entire stack — from designing MongoDB schemas to deploying on Vercel with CI/CD pipelines.',
    projects: [
      {
        name:  'shifters.online',
        url:   'https://shifters.online',
        emoji: '🚛',
        color: '#3b82f6',
        desc:  'Full-stack logistics & Transportation platform. that enables users to book truck loads securely through a KYC-based verification system. Users can register as transporters, add loads, and manage bookings, ensuring that only verified users participate in the ecosystem for enhanced trust and reliability.',
        stack: ['React','Node.js','Express','MongoDB','Tailwind CSS','REST APIs'],
        highlights: ['Real-time order tracking','Admin analytics dashboard','Secure JWT auth','Mobile-responsive UI'],
      },
      {
        name:  'mehrosh.shop',
        url:   'https://mehrosh.shop',
        emoji: '👗',
        color: '#ec4899',
        desc:  'Luxury fashion e-commerce store. Complete shopping experience with variant management, image upload, order management, SEO optimization, and a premium dark UI.',
        stack: ['Next.js 15','MongoDB','Tailwind CSS','Redux Toolkit','RTK Query','Cloudinary'],
        highlights: ['Product variant management','Admin order dashboard','Advanced SEO & sitemaps','Cloudinary image CDN'],
      },
      {
        name:  'makherbals.com',
        url:   'https://makherbals.com',
        emoji: '🌿',
        color: '#10b981',
        desc:  'Herbal products e-commerce website with full product catalog, cart system, checkout flow, and admin panel for managing inventory.',
        stack: ['React.js','MongoDB','Node.js','Tailwind CSS','Mongoose'],
        highlights: ['Full product catalog','Cart & checkout','Admin inventory panel'],
      },
    ],
  },
]

function ProjectItem({ project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display:'block',
        padding:'1.25rem 1.4rem',
        background:`${project.color}08`,
        border:`1px solid ${project.color}22`,
        borderRadius:14,
        marginBottom:'1rem',
        transition:'all 0.25s',
        textDecoration:'none',
      }}
      onMouseEnter={e => { e.currentTarget.style.background=`${project.color}14`; e.currentTarget.style.borderColor=`${project.color}44`; e.currentTarget.style.transform='translateX(6px)' }}
      onMouseLeave={e => { e.currentTarget.style.background=`${project.color}08`; e.currentTarget.style.borderColor=`${project.color}22`; e.currentTarget.style.transform='translateX(0)' }}
    >
      {/* top row */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, marginBottom:'0.6rem', flexWrap:'wrap' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:`${project.color}20`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>
            {project.emoji}
          </div>
          <div>
            <span style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'var(--head)', fontSize:'0.98rem' }}>
              {project.name}
            </span>
            <div style={{ display:'flex', gap:6, marginTop:3 }}>
              <span style={{ fontSize:'0.68rem', fontWeight:600, padding:'2px 8px', borderRadius:99, background:'rgba(16,185,129,0.12)', border:'1px solid rgba(16,185,129,0.25)', color:'#10b981' }}>● Live</span>
            </div>
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={project.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </div>

      {/* desc */}
      <p style={{ color:'var(--text)', fontSize:'0.84rem', lineHeight:1.7, marginBottom:'0.8rem' }}>{project.desc}</p>

      {/* highlights */}
      <ul style={{ listStyle:'none', padding:0, margin:'0 0 0.8rem 0', display:'flex', flexWrap:'wrap', gap:6 }}>
        {project.highlights.map(h => (
          <li key={h} style={{ fontSize:'0.72rem', color:'var(--text-m)', display:'flex', alignItems:'center', gap:4 }}>
            <span style={{ color:project.color }}>✓</span> {h}
          </li>
        ))}
      </ul>

      {/* stack */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
        {project.stack.map(t => <span key={t} className="tech">{t}</span>)}
      </div>
    </a>
  )
}

const ExperienceSection = memo(function ExperienceSection() {
  const secRef  = useRef(null)
  const headRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current,
        { opacity:0, y:30 },
        { opacity:1, y:0, duration:0.8, ease:'power3.out',
          scrollTrigger: { trigger:headRef.current, start:'top 85%' } }
      )
      gsap.fromTo(bodyRef.current,
        { opacity:0, y:50 },
        { opacity:1, y:0, duration:0.9, ease:'power3.out',
          scrollTrigger: { trigger:bodyRef.current, start:'top 80%' } }
      )
    }, secRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="section" ref={secRef}>
      <div className="wrap">
        <div ref={headRef} style={{ textAlign:'center', marginBottom:'4.5rem', opacity:0 }}>
          <div className="label" style={{ justifyContent:'center' }}>Experience</div>
          <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', marginBottom:'1rem' }}>
            My <span className="gt-blue">Journey</span>
          </h2>
          <p style={{ color:'var(--text)', maxWidth:'520px', margin:'0 auto', fontSize:'1.05rem' }}>
            Real-world projects, real users, real impact.
          </p>
        </div>

        <div ref={bodyRef} style={{ maxWidth:900, margin:'0 auto', opacity:0 }}>
          {EXP.map(exp => (
            <div key={exp.role} style={{ display:'flex', gap:'2rem' }}>
              {/* left column: dot + line */}
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:4, flexShrink:0 }}>
                <div className="timeline-dot" />
                <div className="timeline-line" />
              </div>

              {/* right column: card */}
              <div style={{ flex:1, paddingBottom:'3rem' }}>
                <div className="card" style={{ padding:'2.25rem 2.5rem' }}>
                  {/* header */}
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:12, marginBottom:'0.75rem' }}>
                    <div>
                      <span style={{
                        display:'inline-block', fontSize:'0.7rem', fontWeight:700,
                        letterSpacing:'0.14em', textTransform:'uppercase', padding:'3px 12px',
                        borderRadius:99, marginBottom:10,
                        background:`${exp.color}15`, color:exp.color, border:`1px solid ${exp.color}28`,
                      }}>
                        {exp.type}
                      </span>
                      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', fontWeight:800, color:'var(--head)', marginBottom:4 }}>
                        {exp.role}
                      </h3>
                      <p style={{ color:exp.color, fontWeight:600, fontSize:'0.95rem' }}>{exp.company}</p>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <p style={{ color:'var(--text-m)', fontSize:'0.85rem', marginBottom:4 }}>{exp.period}</p>
                      <p style={{ color:exp.color, fontWeight:700, fontSize:'0.9rem' }}>{exp.duration}</p>
                    </div>
                  </div>

                  <p style={{ color:'var(--text)', lineHeight:1.8, fontSize:'0.96rem', marginBottom:'2rem' }}>
                    {exp.summary}
                  </p>

                  {/* projects */}
                  <h4 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.85rem', textTransform:'uppercase', letterSpacing:'0.12em', color:'var(--text-m)', marginBottom:'1rem' }}>
                    Projects Delivered
                  </h4>
                  {exp.projects.map(p => <ProjectItem key={p.name} project={p} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

export default ExperienceSection
