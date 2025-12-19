import { useEffect, useState } from "react"

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })
  return (
    <div className="fixed bottom-6 right-6 z-[1000] group">
      {show && (
        <button
          onClick={scrollTop}
          aria-label="Back to top"
          className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-600 text-white shadow-lg flex items-center justify-center hover:opacity-90"
        >
          ↑
        </button>
      )}
      {show && (
        <div className="absolute -top-8 right-0 px-2 py-1 rounded-full bg-white text-neutral-900 text-xs shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
          Back to the top
        </div>
      )}
    </div>
  )
}
