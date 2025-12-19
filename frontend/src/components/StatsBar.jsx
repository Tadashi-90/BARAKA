export default function StatsBar() {
  const stats = [
    { k: "15+ Years", v: "Experience" },
    { k: "5 Provinces", v: "Coverage" },
    { k: "ISO 9001", v: "Quality" },
    { k: "ISO 14001", v: "Environment" }
  ]
  return (
    <section className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {stats.map(s => (
          <div key={s.k} className="text-center">
            <div className="text-xl font-semibold">{s.k}</div>
            <div className="text-neutral-200">{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
