export default function ProjectGallery() {
  const items = Array.from({ length: 6 }).map((_, i) => `Project ${i + 1}`)
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold">Gallery</h3>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(i => (
            <div key={i} className="rounded-lg h-40 border border-neutral-200 bg-neutral-100 flex items-center justify-center">{i}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

