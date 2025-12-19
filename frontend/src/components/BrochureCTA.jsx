export default function BrochureCTA() {
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="relative overflow-hidden rounded-2xl border border-amber-500 bg-white shadow-md p-8 md:p-10">
          <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-600 opacity-30 blur-lg" />
          <div className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br from-yellow-500 via-amber-600 to-yellow-700 opacity-30 blur-lg" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-sm">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-600" />
                Company Profile
              </div>
              <h3 className="mt-3 text-2xl md:text-3xl font-semibold">Download our company profile</h3>
              <p className="mt-2 text-neutral-700">Get a detailed overview of Baraka’s services, supplies and capabilities.</p>
            </div>
            <button className="relative rounded-full px-5 py-2.5 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white shadow hover:opacity-95">
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
