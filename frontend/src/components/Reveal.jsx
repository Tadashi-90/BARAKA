import { useEffect, useRef, useState } from "react"

export default function Reveal({ children, as = "div", className = "", threshold = 0.15, delay = 0 }) {
  const Tag = as
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setTimeout(() => setVisible(true), delay)
            io.unobserve(el)
          }
        })
      },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, delay])
  const base = "transition-all duration-700 ease-out"
  const start = "opacity-0 translate-y-6"
  const end = "opacity-100 translate-y-0"
  return (
    <Tag ref={ref} className={`${base} ${visible ? end : start} ${className}`}>
      {children}
    </Tag>
  )
}

