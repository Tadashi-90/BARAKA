export default function CoverageGrid() {
  const regions = ["North-Western", "Copperbelt", "Lusaka", "Central", "Southern"]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold">Operational Coverage</h3>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {regions.map(r => (
            <div key={r} className="rounded-md border border-neutral-200 p-4 text-center">{r}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

