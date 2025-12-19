import { Link } from "react-router-dom"
export default function ServiceCard({ title, items = [], icon = "gear", bg }) {
  const icons = {
    gear: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/90">
        <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm9.4 4a7.4 7.4 0 01-.2 1.7l2 1.5-2 3.5-2.4-.7a7.8 7.8 0 01-2 1.1l-.6 2.4h-4l-.6-2.4a7.8 7.8 0 01-2-1.1l-2.4.7-2-3.5 2-1.5a7.4 7.4 0 01-.2-1.7c0-.6.1-1.2.2-1.7l-2-1.5 2-3.5 2.4.7a7.8 7.8 0 012-1.1l.6-2.4h4l.6 2.4a7.8 7.8 0 012 1.1l2.4-.7 2 3.5-2 1.5c.1.5.2 1.1.2 1.7z" fill="currentColor" />
      </svg>
    ),
    truck: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/90">
        <path d="M3 7h11v7H3V7zm11 2h3l3 3v2h-6V9zM6 17a2 2 0 104 0H6zm8 0a2 2 0 104 0h-4z" fill="currentColor" />
      </svg>
    ),
    pickaxe: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/90">
        <path d="M3 6c6-3 12-3 18 0l-2 2c-5-2.5-9-2.5-14 0L3 6zm9 4l8 8-2 2-8-8-5 5-2-2 5-5-1-1 2-2 1 1z" fill="currentColor" />
      </svg>
    ),
    helmet: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/90">
        <path d="M12 4a8 8 0 018 8H4a8 8 0 018-8zm-8 10h16v3H4v-3z" fill="currentColor" />
      </svg>
    ),
    users: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/90">
        <path d="M8 12a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM4 20a4 4 0 018 0H4zm10 0a4 4 0 016 0h-6z" fill="currentColor" />
      </svg>
    )
  }
  const descMap = (t) => {
    const s = t.toLowerCase()
    if (s.includes("construction") || s.includes("civil"))
      return "General and commercial building, roads, drainage, earthworks and supervised site delivery."
    if (s.includes("mechanical") || s.includes("engineering"))
      return "Industrial mechanical works, steel fabrication, motors and engines, pumps and pneumatic systems."
    if (s.includes("mining"))
      return "Development, long hole drilling, surface and underground contracts, TLP and production maintenance."
    if (s.includes("transport") || s.includes("logistics"))
      return "Nationwide and cross‑border haulage with fleet management focused on safe, on‑time delivery."
    if (s.includes("labour"))
      return "Skilled electricians, boilermakers, welders, fitters, riggers and assistants on demand."
    return "Delivering high‑quality, value‑driven outcomes across Zambia."
  }
  const desc = descMap(title)
  const bgMap = (t) => {
    const s = t.toLowerCase()
    if (s.includes("construction") || s.includes("civil")) return "/civil-work-2.jpg"
    if (s.includes("mechanical") || s.includes("engineering")) return "/engineering.webp"
    if (s.includes("mining")) return "/miners.avif"
    if (s.includes("transport") || s.includes("logistics")) return "/logistics.avif"
    if (s.includes("labour")) return "/hire.jpg"
    return "/construction.webp"
  }
  const bgSrc = bg || bgMap(title)
  const slug = title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  return (
    <div className="group relative overflow-hidden rounded-[28px] bg-white border border-amber-500 shadow-md transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-40 w-full">
        <img src={bgSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/10 to-transparent" />
        <div className="absolute left-4 top-4 h-20 w-20 rounded-[18px] bg-gradient-to-br from-white/30 to-white/10 flex items-center justify-center">
          {icons[icon]}
        </div>
      </div>
      <div className="p-6">
        <h4 className="text-2xl font-semibold text-neutral-900">{title}</h4>
        <p className="mt-3 text-neutral-800">{desc}</p>
        <Link to={`/services/${slug}`} className="mt-6 inline-block rounded-full px-4 py-2 bg-neutral-900 text-white transition-colors hover:bg-neutral-800">Learn more</Link>
      </div>
    </div>
  )
}
