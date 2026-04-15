import { useEffect, useState } from 'react'

/**
 * Hook: useTypingEffect
 * Cycles through an array of strings with a typewriter effect
 */
export function useTypingEffect(strings = [], typeSpeed = 80, deleteSpeed = 50, pauseTime = 1800) {
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopIndex, setLoopIndex] = useState(0)

  useEffect(() => {
    const current = strings[loopIndex % strings.length]
    let timeout

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setLoopIndex((i) => i + 1)
    } else {
      const speed = isDeleting ? deleteSpeed : typeSpeed
      timeout = setTimeout(() => {
        setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1))
      }, speed)
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting, loopIndex, strings, typeSpeed, deleteSpeed, pauseTime])

  return text
}
