export default function ISOCompliance() {
  const items = ["ISO 9001:2000", "ISO 14001", "HSE Compliance"]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">Standards & Compliance</h3>
        <div className="mt-6 flex flex-wrap gap-4">
          {items.map(i => (
            <div key={i} className="px-4 py-2 rounded border border-neutral-200 bg-white">{i}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
