import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const rpos  = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const d = dot.current
    const r = ring.current
    if (!d || !r) return

    const move = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      d.style.left = e.clientX + 'px'
      d.style.top  = e.clientY + 'px'
    }

    let raf
    const tick = () => {
      rpos.current.x += (mouse.current.x - rpos.current.x) * 0.09
      rpos.current.y += (mouse.current.y - rpos.current.y) * 0.09
      r.style.left = rpos.current.x + 'px'
      r.style.top  = rpos.current.y + 'px'
      raf = requestAnimationFrame(tick)
    }

    const down = () => d.classList.add('clicking')
    const up   = () => d.classList.remove('clicking')

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot}  className="cursor" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
