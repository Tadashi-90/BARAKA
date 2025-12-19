import { useState } from "react"

export default function Testimonials() {
  const items = [
    { q: "Reliable partners for our mining projects.", a: "Operations Director, Ndola", img: "/hire.jpg" },
    { q: "Delivered on time with exceptional quality.", a: "Project Manager, Solwezi", img: "/engineering.webp" }
  ]
  const [i, setI] = useState(0)
  const prev = () => setI(i => (i - 1 + items.length) % items.length)
  const next = () => setI(i => (i + 1) % items.length)
  const t = items[i]
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-neutral-900 text-center">What partners say</h2>
        <div className="mt-10 relative flex items-center justify-center">
          <div className="relative w-full max-w-4xl rounded-[28px] bg-neutral-900 text-white p-10 flex items-center justify-between gap-10 shadow-xl">
            <div className="absolute top-6 left-6 h-6 w-6 rounded-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600" />
            <div className="max-w-xl">
              <p className="text-white/90 leading-relaxed">{t.q}</p>
              <p className="mt-4 text-sm text-white/70">{t.a}</p>
            </div>
            <div className="shrink-0 ml-auto">
              <div className="h-48 w-56 rounded-[20px] overflow-hidden">
                <img src={t.img} alt="" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-6">
          <button onClick={prev} className="h-12 w-12 rounded-full bg-neutral-200 text-neutral-900 flex items-center justify-center">←</button>
          <button onClick={next} className="h-12 w-12 rounded-full bg-neutral-200 text-neutral-900 flex items-center justify-center">→</button>
        </div>
      </div>
    </section>
  )
}
