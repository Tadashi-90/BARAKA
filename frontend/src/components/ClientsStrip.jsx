export default function ClientsStrip() {
  const clients = [
    "RDA",
    "NCZ",
    "Ndola Lime",
    "Dangote",
    "Mutanda Schools",
    "Health Posts"
  ]
  return (
    <section className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-xl text-white">Trusted by</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {clients.map(c => (
            <div key={c} className="rounded-md p-3 text-center text-white">{c}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
