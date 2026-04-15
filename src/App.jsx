import { lazy, Suspense } from 'react'
import './index.css'
import './responsive.css'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HeroSection from './sections/HeroSection'
import { useLenis } from './hooks/useLenis'

const AboutSection      = lazy(() => import('./sections/AboutSection'))
const SkillsSection     = lazy(() => import('./sections/SkillsSection'))
const ExperienceSection = lazy(() => import('./sections/ExperienceSection'))
const ProjectsSection   = lazy(() => import('./sections/ProjectsSection'))
const ContactSection    = lazy(() => import('./sections/ContactSection'))

function Loader() {
  return (
    <div style={{ minHeight:400, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{
        width:32, height:32, borderRadius:'50%',
        border:'2px solid rgba(139,92,246,0.2)',
        borderTopColor:'var(--p)',
        animation:'spin-ring 0.8s linear infinite',
      }} />
    </div>
  )
}

export default function App() {
  useLenis()
  return (
    <>
      <CustomCursor />
      <div style={{ minHeight:'100vh' }}>
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <Suspense fallback={<Loader />}><AboutSection /></Suspense>
          <Suspense fallback={<Loader />}><SkillsSection /></Suspense>
          <Suspense fallback={<Loader />}><ExperienceSection /></Suspense>
          <Suspense fallback={<Loader />}><ProjectsSection /></Suspense>
          <Suspense fallback={<Loader />}><ContactSection /></Suspense>
        </main>
        <Footer />
      </div>
    </>
  )
}