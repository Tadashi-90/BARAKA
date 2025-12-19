export default function ClientLogos() {
  const clients = ["RDA", "NCZ", "Ndola Lime", "Dangote", "Schools", "Health Posts"]
  return (
    <section className="bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-xl text-neutral-300">Clients</h3>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {clients.map(c => (
            <div key={c} className="rounded-md border border-neutral-800 p-3 text-center text-neutral-300">{c}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

