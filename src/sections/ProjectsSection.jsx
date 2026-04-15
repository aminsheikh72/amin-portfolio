import { useState, useMemo, memo, useCallback, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    id: 1, category: 'web', featured: true,
    emoji: '🚛', color: '#3b82f6',
    title: 'Shifters Online',
    url: 'shifters.online',
    liveUrl: 'https://shifters.online',
    github: 'https://github.com/aminsheikh72',
    desc: 'Full-stack logistics & Transportation platform. that enables users to book truck loads securely through a KYC-based verification system. Users can register as transporters, add loads, and manage bookings, ensuring that only verified users participate in the ecosystem for enhanced trust and reliability.',
    stack: ['React','Node.js','Express','MongoDB','Tailwind CSS','REST APIs',"Rtk Query"],
    features: ["Kyc verification",'Admin dashboard','JWT Auth','Mobile responsive'],
  },
  {
    id: 2, category: 'web', featured: true,
    emoji: '👗', color: '#ec4899',
    title: 'Mehrosh Shop',
    url: 'mehrosh.shop',
    liveUrl: 'https://mehrosh.shop',
    github: 'https://github.com/aminsheikh72',
    desc: 'Luxury fashion e-commerce with advanced product variant management, Cloudinary image CDN, SEO optimization, admin order panel, and a premium dark UI.',
    stack: ['Next.js 15','MongoDB','Redux Toolkit','Tailwind CSS','Cloudinary'],
    features: ['Variant management','Advanced SEO','Admin panel','RTK Query'],
  },
  {
    id: 3, category: 'web', featured: false,
    emoji: '🌿', color: '#10b981',
    title: 'Makherbals',
    url: 'makherbals.com',
    liveUrl: 'https://makherbals.com',
    github: 'https://github.com/aminsheikh72',
    desc: 'Herbal products e-commerce with product catalog, cart functionality, admin inventory management, and SSR for fast initial page loads.',
    stack: ['Next.js','MongoDB','Node.js','Tailwind CSS','Mongoose'],
    features: ["Payment gatway",'Cart & checkout','Inventory panel','Responsive'],
  },
  {
    id: 4, category: 'web', featured: false,
    emoji: '🤖', color: '#8b5cf6',
    title: 'ChatBot',
    url: 'echo-mind-chatbot.vercel.app',
    liveUrl: 'https://echo-mind-chatbot.vercel.app',
    github: 'https://github.com/aminsheikh72',
    desc: 'Echo Mind is an AI-powered chatbot built using Large Language Models (LLMs) that enables intelligent, real-time conversations. It can understand user queries, generate contextual responses, and provide a seamless interactive chat experience.',
    stack: ['React','Vite','LLM','Tailwind CSS',"Nodejs"],
    features: ['Real-time conversations','Contextual responses','Seamless interactive chat experience'],
  },
    {
    id: 5, category: 'web', featured: false,
    emoji: '🤝', color: '#8b5cf6',
    title: 'Influencer adda',
    url: 'https://influencer-three.vercel.app',
    liveUrl: 'https://influencer-three.vercel.app',
    github: 'https://github.com/aminsheikh72',
    desc: 'Influencer is a full-stack platform that allows brands and individuals to discover, connect, and book influencers for collaborations. It streamlines the process of influencer marketing by enabling seamless communication, booking, and campaign management.',
    stack: ['React','Vite','Redux toolkit','Tailwind CSS',"Nodejs"],
    features: ['collab with influencer',"influencer management","booking system","campaign management"],
  },
      {
    id: 6, category: 'web', featured: false,
    emoji: '✈️', color: '#8b5cf6',
    title: 'Trip planner',
    url: 'https://trip-planner-topaz-sigma.vercel.app/',
    liveUrl: 'https://trip-planner-topaz-sigma.vercel.app/',
    github: 'https://github.com/aminsheikh72',
    desc: 'Trip Planner is an AI-powered travel assistant that generates personalized travel plans based on user preferences, leveraging LLM capabilities to provide intelligent recommendations for destinations, itineraries, and activities.',
    stack: ['React','Vite','LLM','Tailwind CSS',"Nodejs"],
    features: ['Ai-agent','trip planner','ai assistant'],
  },
  
]

const FILTERS = ['Web']

function ProjCard({ project }) {
  const BG = {
    background: `linear-gradient(135deg, ${project.color}20 0%, ${project.color}07 100%)`,
    borderBottom: `1px solid ${project.color}18`,
    height: 190,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  }

  return (
    <article className="proj-card" aria-label={project.title} style={{ willChange: 'transform' }}>
      {/* thumbnail */}
      <div className="proj-thumb">
        <div className="proj-thumb-inner" style={BG}>
          {/* static decorative circle — no animation, just visual depth */}
          <div style={{
            position: 'absolute',
            width: 180, height: 180,
            borderRadius: '50%',
            border: `1px solid ${project.color}18`,
            top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            pointerEvents: 'none',
          }} aria-hidden="true" />
          <div style={{
            position: 'absolute',
            width: 110, height: 110,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${project.color}14 0%, transparent 70%)`,
            top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            pointerEvents: 'none',
          }} aria-hidden="true" />

          <span style={{ fontSize: '3rem', position: 'relative', zIndex: 1, filter: `drop-shadow(0 0 16px ${project.color}70)` }}>
            {project.emoji}
          </span>
          <span style={{ fontSize: '0.75rem', color: `${project.color}90`, fontWeight: 700, marginTop: 8, fontFamily: 'var(--font-display)', letterSpacing: '0.08em', position: 'relative', zIndex: 1 }}>
            {project.url}
          </span>
          {project.featured && (
            <div style={{
              position: 'absolute', top: 12, right: 12,
              fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px', borderRadius: 99,
              background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}40`,
            }}>⭐ Featured</div>
          )}
        </div>
        <div className="proj-overlay" aria-hidden="true" />
      </div>

      {/* content */}
      <div style={{ padding: '1.5rem 1.75rem 1.75rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--head)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          {project.title}
        </h3>
        <p style={{ color: 'var(--text-m)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1rem' }}>
          {project.desc}
        </p>

        {/* features */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '1rem' }}>
          {project.features.map(f => (
            <span key={f} style={{ fontSize: '0.7rem', color: `${project.color}cc`, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ color: project.color }}>✓</span>{f}
            </span>
          ))}
        </div>

        {/* stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '1.25rem' }}>
          {project.stack.map(t => <span key={t} className="tech">{t}</span>)}
        </div>

        {/* links */}
        <div style={{ display: 'flex', gap: 10 }}>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            className="btn btn-solid" style={{ flex: 1, justifyContent: 'center', padding: '0.6rem 1rem', fontSize: '0.85rem', borderRadius: 12 }}
            aria-label={`Live demo of ${project.title}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="btn btn-ghost" style={{ padding: '0.6rem 1.1rem', fontSize: '0.85rem', borderRadius: 12 }}
            aria-label={`GitHub source for ${project.title}`}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </div>
    </article>
  )
}

const ProjectsSection = memo(function ProjectsSection() {
  const [filter, setFilter] = useState('All')
  const headRef = useRef(null)
  const gridRef = useRef(null)

  const filtered = useMemo(
    () => filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter.toLowerCase()),
    [filter]
  )

  const handleFilter = useCallback(f => setFilter(f), [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current,
        { opacity:0, y:30 },
        { opacity:1, y:0, duration:0.8, ease:'power3.out',
          scrollTrigger: { trigger:headRef.current, start:'top 85%' } }
      )
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const cards = gridRef.current?.children
    if (!cards) return
    gsap.fromTo(Array.from(cards),
      { opacity:0, y:40, scale:0.97 },
      { opacity:1, y:0, scale:1, duration:0.6, ease:'power3.out', stagger:0.1, delay:0.05 }
    )
  }, [filtered])

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div ref={headRef} style={{ textAlign:'center', marginBottom:'3.5rem', opacity:0 }}>
          <div className="label" style={{ justifyContent:'center' }}>Projects</div>
          <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', marginBottom:'1rem' }}>
            What I've <span className="gt-purple">Built</span>
          </h2>
          <p style={{ color:'var(--text)', maxWidth:'500px', margin:'0 auto', fontSize:'1.05rem' }}>
            Production apps with real users — not just side projects.
          </p>
        </div>

        {/* filters */}
        <div style={{ display:'flex', justifyContent:'center', gap:10, marginBottom:'3rem', flexWrap:'wrap' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => handleFilter(f)}
                    className={`filter ${filter===f ? 'active' : ''}`}
                    aria-pressed={filter===f}>{f}</button>
          ))}
        </div>

        {/* grid */}
        <div ref={gridRef} style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:'1.5rem' }}>
          {filtered.map(p => <ProjCard key={p.id} project={p} />)}
        </div>

        {/* GitHub CTA */}
        <div style={{ textAlign:'center', marginTop:'3.5rem' }}>
          <a href="https://github.com/aminsheikh72" target="_blank" rel="noopener noreferrer"
             className="btn btn-ghost" style={{ display:'inline-flex' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
})

export default ProjectsSection
