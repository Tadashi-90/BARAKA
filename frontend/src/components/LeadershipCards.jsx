export default function LeadershipCards() {
  const items = [
    "CEO",
    "Administration Director",
    "Senior Operations MD",
    "Assistant Operations MD",
    "COO & Finance Director"
  ]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold">Leadership</h3>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(i => (
            <div key={i} className="rounded-lg border border-neutral-200 p-6 text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-neutral-200" />
              <div className="mt-4">{i}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

