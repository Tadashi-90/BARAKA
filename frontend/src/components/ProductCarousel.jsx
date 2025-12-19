import { useState, useMemo } from "react"

export default function ProductCarousel({ items = [] }) {
  const slides = useMemo(
    () =>
      items.map((t) => ({
        title: t,
        desc: describe(t)
      })),
    [items]
  )
  const [i, setI] = useState(Math.floor(slides.length / 2))
  const prev = () => setI((v) => (v - 1 + slides.length) % slides.length)
  const next = () => setI((v) => (v + 1) % slides.length)
  const go = (idx) => setI(idx)
  const CARD_W = 320
  const GAP = 24
  const STEP = CARD_W + GAP
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="relative h-80 md:h-96 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {slides.map((s, idx) => {
              const offset = idx - i
              const x = offset * STEP
              const scale = offset === 0 ? 1.08 : Math.abs(offset) === 1 ? 0.93 : 0.86
              const z = 100 - Math.abs(offset)
              const opacity = Math.abs(offset) > 2 ? 0 : 1
              return (
                <div
                  key={s.title}
                  style={{
                    transform: `translateX(${x}px) scale(${scale})`,
                    zIndex: z,
                    opacity
                  }}
                  className="absolute transition-transform duration-500 ease-out"
                >
                  <div className="w-72 md:w-80 rounded-xl bg-white border border-amber-500 shadow-md p-4">
                    <div className="h-32 w-full rounded-lg border border-neutral-200 bg-white" />
                    <div className="mt-4 text-lg font-semibold text-neutral-900">{s.title}</div>
                    <p className="mt-2 text-neutral-700">{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="absolute inset-y-0 left-0 flex items-center pl-2 z-[999] pointer-events-auto">
            <button
              onClick={prev}
              className="h-10 w-10 rounded-full bg-neutral-200 text-neutral-900 flex items-center justify-center"
              aria-label="Previous"
            >
              ←
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 z-[999] pointer-events-auto">
            <button
              onClick={next}
              className="h-10 w-10 rounded-full bg-neutral-200 text-neutral-900 flex items-center justify-center"
              aria-label="Next"
            >
              →
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => go(idx)}
              className={`h-2.5 w-2.5 rounded-full ${i === idx ? "bg-amber-600" : "bg-neutral-300"}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function describe(title) {
  const t = title.toLowerCase()
  if (t.includes("pump") || t.includes("valve") || t.includes("bearing"))
    return "Industrial flow and motion parts for reliable plant operations."
  if (t.includes("electrical") || t.includes("motor") || t.includes("generator") || t.includes("control"))
    return "Electrical equipment and controls for installation and maintenance."
  if (t.includes("mining"))
    return "Core equipment and spares supporting surface and underground mining."
  if (t.includes("conveyor") || t.includes("gearbox"))
    return "Material handling components for efficient conveying and power transmission."
  if (t.includes("locomotive"))
    return "Rail and haulage spares to keep logistics moving."
  if (t.includes("steel") || t.includes("pipes") || t.includes("flanges") || t.includes("gratings"))
    return "Steel products and fittings for fabrication and site works."
  if (t.includes("ppe") || t.includes("safety"))
    return "Certified personal protective equipment and site safety supplies."
  if (t.includes("chemical"))
    return "Industrial and analytical chemicals for process and lab use."
  if (t.includes("food"))
    return "Catering and consumables for industrial sites and camps."
  if (t.includes("paint") || t.includes("corrosion"))
    return "Coatings and corrosion protection for long‑lasting assets."
  return "High-quality supplies sourced from trusted manufacturers."
}
