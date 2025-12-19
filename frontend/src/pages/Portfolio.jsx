import Reveal from "../components/Reveal"

const projects = [
  "Road Development Agency (RDA – North Western Province)",
  "Nitrogen Chemicals of Zambia (NCZ)",
  "Ndola Lime Zambia Limited",
  "Dangote Industries Zambia",
  "School classroom blocks (Mutanda, Likungu, Lusala, Kaula)",
  "Health posts and institutional buildings",
  "Road rehabilitation & drainage projects"
]
const clients = [
  "Road Development Agency (RDA – NWP)",
  "Nitrogen Chemicals of Zambia (NCZ)",
  "Ndola Lime Zambia Limited",
  "Dangote Industries Zambia",
  "Mutanda Schools",
  "Health Posts"
]

export default function Portfolio() {
  return (
    <div className="bg-white text-neutral-900 pb-20">
      <section className="relative bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600">
        <div className="max-w-7xl mx-auto px-6 py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-1 text-white">
              <span className="h-2 w-2 rounded-full bg-white" />
              Our Work
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-white">Portfolio</h1>
            <p className="mt-3 text-white/90 max-w-3xl mx-auto">
              Selected civil, mechanical, mining and logistics projects delivered safely, on time and with measurable value across Zambia.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="w-full h-28">
            <path d="M0,80 C360,150 1080,30 1440,90 L1440,140 L0,140 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-6 mt-12 space-y-12">
        <Reveal>
          <h2 className="text-2xl font-semibold text-center">Featured Projects</h2>
        </Reveal>
        <Reveal className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
            <div key={p} className="relative rounded-2xl bg-white border border-amber-500 shadow-md">
              <div className="h-36 w-full rounded-t-2xl bg-white" />
              <div className="p-6">
                <div className="h-2 w-10 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded" />
                <h3 className="mt-4 text-lg font-semibold text-neutral-900">{p}</h3>
                <p className="mt-2 text-sm text-neutral-700">
                  Delivered with strict QA/QC, HSE controls and disciplined project management.
                </p>
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <h2 className="text-2xl font-semibold text-center">Trusted By</h2>
        </Reveal>
        <Reveal className="mt-4">
          <div className="rounded-2xl border border-amber-500 bg-white shadow-md p-6 md:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {clients.map(c => (
                <div key={c} className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-center text-neutral-800">
                  {c}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
