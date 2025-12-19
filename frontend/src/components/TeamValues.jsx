export default function TeamValues() {
  const values = ["Integrity", "Professionalism", "Transparency", "Innovation"]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">Team Values</h3>
        <div className="mt-6 flex flex-wrap gap-4">
          {values.map(v => (
            <div key={v} className="px-4 py-2 rounded border border-neutral-200 bg-white">{v}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
