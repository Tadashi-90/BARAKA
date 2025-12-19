import PageHero from "../components/PageHero"
import Reveal from "../components/Reveal"

export default function News() {
  const items = [
    { title: "New civil works contract awarded", date: "2025-11-02" },
    { title: "Expansion of transport fleet", date: "2025-10-15" },
    { title: "HSE training completed across sites", date: "2025-09-28" }
  ]
  return (
    <div className="pb-20">
      <PageHero
        title="News"
        subtitle="Updates from Baraka operations"
        images={["/construction.webp", "/engineering.webp", "/logistics.avif"]}
      />
      <Reveal className="max-w-7xl mx-auto px-6 mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(n => (
          <div key={n.title} className="rounded-lg border border-neutral-200 bg-white p-6">
            <div className="h-2 w-10 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-700 rounded" />
            <h3 className="mt-4 text-lg font-semibold text-neutral-900">{n.title}</h3>
            <p className="mt-2 text-sm text-neutral-600">{n.date}</p>
          </div>
        ))}
      </Reveal>
    </div>
  )
}
