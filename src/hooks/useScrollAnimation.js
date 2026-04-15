import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hook: useScrollAnimation
 * Reveals elements with fade + slide using GSAP ScrollTrigger
 * @param {object} options - animation options
 */
export function useScrollAnimation(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      y = 40,
      opacity = 0,
      duration = 0.8,
      ease = 'power3.out',
      delay = 0,
      stagger = 0,
      trigger = el,
      start = 'top 88%',
      scrub = false,
    } = options

    const targets = stagger > 0 ? el.children : el
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity },
        {
          y: 0,
          opacity: 1,
          duration,
          ease,
          delay,
          stagger,
          scrollTrigger: {
            trigger,
            start,
            toggleActions: 'play none none none',
            scrub,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return ref
}

/**
 * Hook: useStaggerChildren
 * Stagger-reveals direct children of a container
 */
export function useStaggerChildren(stagger = 0.1, options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const { y = 30, duration = 0.7, ease = 'power3.out', start = 'top 85%' } = options

    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(el.children),
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          ease,
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return ref
}
