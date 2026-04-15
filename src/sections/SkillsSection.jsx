import { memo, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Frontend icons
import { FaHtml5, FaCss3Alt, FaReact, FaDocker, FaGitAlt, FaGithub, FaNode } from 'react-icons/fa'
import { SiJavascript, SiTypescript, SiTailwindcss, SiNextdotjs, SiExpress, SiMongodb, SiMongoose, SiRedux, SiReactquery, SiReact, SiGithubactions, SiVite, SiVercel, SiPostman } from 'react-icons/si'

gsap.registerPlugin(ScrollTrigger)

/* ── colour palette for icon glow ── */
const C = {
  html:    '#e34f26',
  css:     '#1572b6',
  js:      '#f7df1e',
  ts:      '#3178c6',
  tw:      '#06b6d4',
  react:   '#61dafb',
  next:    '#ffffff',
  node:    '#339933',
  express: '#ffffff',
  mongo:   '#47a248',
  redux:   '#764abc',
  rq:      '#ff4154',
  rn:      '#61dafb',
  docker:  '#2496ed',
  git:     '#f05032',
  github:  '#ffffff',
  actions: '#2088ff',
  vercel:  '#ffffff',
}

const CATS = [
  {
    label: 'Frontend',
    accent: '#8b5cf6',
    emoji: '🎨',
    skills: [
      { name: 'HTML5',        icon: FaHtml5,      color: C.html    },
      { name: 'CSS3',         icon: FaCss3Alt,    color: C.css     },
      { name: 'JavaScript',   icon: SiJavascript, color: C.js      },
      { name: 'TypeScript',   icon: SiTypescript, color: C.ts      },
      { name: 'Tailwind CSS', icon: SiTailwindcss,color: C.tw      },
      { name: 'React.js',     icon: FaReact,      color: C.react   },
      { name: 'Next.js',      icon: SiNextdotjs,  color: C.next    },
    ],
  },
  {
    label: 'Backend',
    accent: '#3b82f6',
    emoji: '⚙️',
    skills: [
      { name: 'Node.js',    icon: FaNode,      color: C.node    },
      { name: 'Express.js', icon: SiExpress,   color: C.express },
      { name: 'MongoDB',    icon: SiMongodb,   color: C.mongo   },
      { name: 'Mongoose',   icon: SiMongodb,   color: '#880000' },
    ],
  },
  {
    label: 'State Management',
    accent: '#06b6d4',
    emoji: '🗂️',
    skills: [
      { name: 'Redux Toolkit', icon: SiRedux,      color: C.redux },
      { name: 'RTK Query',     icon: SiRedux,      color: '#a855f7' },
      { name: 'TanStack Query',icon: SiReactquery, color: C.rq    },
    ],
  },
  {
    label: 'Mobile',
    accent: '#a78bfa',
    emoji: '📱',
    skills: [
      { name: 'React Native', icon: SiReact,       color: '#61dafb'  },
      { name: 'NativeWind',   icon: SiTailwindcss, color: '#06b6d4'  },
    ],
  },
  {
    label: 'DevOps & Tools',
    accent: '#10b981',
    emoji: '🔧',
    skills: [
      { name: 'Git',             icon: FaGitAlt,        color: C.git     },
      { name: 'GitHub',          icon: FaGithub,        color: C.github  },
      { name: 'GitHub Actions',  icon: SiGithubactions, color: C.actions },
      { name: 'Docker',          icon: FaDocker,        color: C.docker  },
      { name: 'Vercel',          icon: SiVercel,        color: C.vercel  },
      { name: 'Vite',            icon: SiVite,          color: '#646cff' },
      { name: 'Postman',         icon: SiPostman,       color: '#ff6c37' },
    ],
  },
]

/* ── single skill card ── */
const SkillCard = memo(function SkillCard({ name, icon: Icon, color }) {
  return (
    <div
      className="skill-card"
      role="listitem"
      style={{ '--sk-color': color }}
    >
      <div
        className="skill-icon-wrap"
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `${color}18`,
          border: `1px solid ${color}30`,
          transition: 'all 0.25s',
          flexShrink: 0,
        }}
      >
        <Icon
          size={26}
          color={color}
          style={{ filter: `drop-shadow(0 0 6px ${color}60)`, transition: 'filter 0.25s' }}
        />
      </div>
      <span className="skill-name">{name}</span>
    </div>
  )
})

/* ── category block – own useEffect so no hooks-in-loop ── */
const SkillCat = memo(function SkillCat({ cat, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          delay: index * 0.07,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
    return () => ctx.revert()
  }, [index])

  return (
    <div ref={ref} style={{ opacity: 0 }}>
      {/* category header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
        <span
          style={{
            padding: '4px 16px',
            borderRadius: 99,
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            background: `${cat.accent}18`,
            color: cat.accent,
            border: `1px solid ${cat.accent}28`,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          {cat.emoji} {cat.label}
        </span>
        <div
          style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(to right, ${cat.accent}30, transparent)`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* skill grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: 10,
        }}
        role="list"
        aria-label={`${cat.label} skills`}
      >
        {cat.skills.map((s) => (
          <SkillCard key={s.name} {...s} />
        ))}
      </div>
    </div>
  )
})

/* ── section ── */
const SkillsSection = memo(function SkillsSection() {
  const headRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" className="section">
      <div className="wrap">
        {/* header */}
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '4.5rem', opacity: 0 }}>
          <div className="label" style={{ justifyContent: 'center' }}>
            Tech Stack
          </div>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>
            Tools I <span className="gt-purple">Master</span>
          </h2>
          <p style={{ color: 'var(--text)', maxWidth: 500, margin: '0 auto', fontSize: '1.05rem' }}>
            A curated set of technologies I use to bring ideas to life.
          </p>
        </div>

        {/* categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {CATS.map((cat, i) => (
            <SkillCat key={cat.label} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
})

export default SkillsSection
