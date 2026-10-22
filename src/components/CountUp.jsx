import { useEffect, useRef, useState } from "react"

export default function CountUp({ end, duration = 1400 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frameId
    let observer
    let started = false

    const animate = () => {
      if (started) return
      started = true
      if (reduceMotion) {
        setCount(end)
        return
      }
      const startTime = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(end * eased))
        if (progress < 1) frameId = window.requestAnimationFrame(tick)
      }
      frameId = window.requestAnimationFrame(tick)
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          animate()
          observer.disconnect()
        }
      }, { threshold: 0.35 })
      observer.observe(node)
    } else {
      animate()
    }

    return () => {
      observer?.disconnect()
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [duration, end])

  return <span ref={ref} aria-hidden="true">{count.toLocaleString("ko-KR")}</span>
}
