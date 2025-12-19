import { useParams, Link } from "react-router-dom"
import Reveal from "../components/Reveal"

const catalog = {
  "construction-and-civil-works": {
    title: "Construction & Civil Works",
    intro:
      "End‑to‑end delivery of buildings and civil infrastructure with disciplined QA/QC, safety and schedule control.",
    items: [
      ["General building and housing construction", "Residential and commercial builds from foundations to finishing."],
      ["Commercial construction", "Warehouses, retail and office spaces to specification."],
      ["Road construction, rehabilitation & resurfacing", "New carriageways and upgrades with proper surfacing."],
      ["Road routine maintenance, pavements & drainage", "Shoulders, sidewalks and stormwater systems maintained."],
      ["Earthworks and concrete slabs", "Bulk earth moving, compaction and slab pouring."],
      ["Culvert installation", "Drainage structures sized and installed to standards."],
      ["Warehousing construction", "Steel and concrete warehouses with efficient layouts."],
      ["Site establishment and supervision", "Mobilization, temporary works and day‑to‑day site control."]
    ],
    image: "/civil-work-2.jpg"
  },
  "mechanical-and-engineering-services": {
    title: "Mechanical & Engineering Services",
    intro: "Industrial mechanical projects, maintenance and fabrication executed safely and precisely.",
    items: [
      ["Mechanical engineering works", "Assembly, alignment and commissioning of plant equipment."],
      ["Fabrication of steel structures", "Cutting, welding and erection of custom steelwork."],
      ["Industrial motor installation, repair & maintenance", "AC/DC motors installed and serviced to OEM specs."],
      ["Industrial engine refurbishing and overhaul", "Engines rebuilt with testing and warranty."],
      ["Pumps installation, repair & pipe works", "Pump sets, piping and valves configured and maintained."],
      ["Valves and pneumatic systems repairs", "Process control equipment serviced for reliability."],
      ["Line boring", "Precision on‑site machining for worn components."]
    ],
    image: "/engineering.webp"
  },
  "mining-services": {
    title: "Mining Services",
    intro: "Surface and underground mining support with experienced teams and compliant methods.",
    items: [
      ["Mining development (primary & secondary)", "Drifts, raises and stopes developed to plan."],
      ["Long hole drilling (LHD)", "Accurate production drilling with QA checks."],
      ["Underground and surface mining contracts", "Contracted crews and equipment for production."],
      ["Tailings Leach Plant (TLP) works", "Plant upgrade and maintenance with minimal downtime."],
      ["Cyclones supply and maintenance", "Supply and service of classification equipment."],
      ["Mining excavator maintenance", "Scheduled maintenance and component change‑out."],
      ["Mining haulage and production maintenance", "Ore movement and equipment uptime support."]
    ],
    image: "/miners.avif"
  },
  "transport-and-logistics": {
    title: "Transport & Logistics",
    intro: "Nationwide and cross‑border haulage operated with fleet management, compliance and safety.",
    items: [
      ["Transportation of mining goods, ore, fertilizer, cement, lime, crushed stone, sand", "Bulk and packaged cargo moved reliably."],
      ["Nationwide and cross-border logistics", "Domestic and regional routes with tracking."],
      ["Fleet and haulage management", "Dispatch, maintenance and driver management."]
    ],
    image: "/logistics.avif"
  },
  "labour-hire": {
    title: "Labour Hire",
    intro: "Skilled trades and assistants supplied on demand with HSE compliance and supervision.",
    items: [
      ["Electricians", "Industrial electrical installation and maintenance."],
      ["Boilermakers", "Steel fabrication and plate work."],
      ["Welders", "Certified welding across processes and materials."],
      ["Fitters", "Mechanical fitting and equipment maintenance."],
      ["Riggers and assistants", "Lifting operations and site support."]
    ],
    image: "/hire.jpg"
  }
}

function toSlug(title) {
  return title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const svc = catalog[slug]
  if (!svc) {
    return (
      <div className="bg-white text-neutral-900 py-24 text-center">
        <div className="text-2xl font-semibold">Service not found</div>
        <Link to="/offerings" className="mt-4 inline-block rounded-full px-4 py-2 bg-neutral-900 text-white">Back to services</Link>
      </div>
    )
  }
  return (
    <div className="bg-white text-neutral-900 pb-20">
      <section className="relative bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-1">
              <span className="h-2 w-2 rounded-full bg-white" />
              Service
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-semibold">{svc.title}</h1>
            <p className="mt-3 text-white/90 max-w-3xl mx-auto">{svc.intro}</p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="w-full h-24">
            <path d="M0,80 C360,150 1080,30 1440,90 L1440,140 L0,140 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>
      <section className="bg-white text-neutral-900">
        <div className="max-w-7xl mx-auto px-6 pt-10">
          <div className="relative max-w-4xl mx-auto">
            <img src={svc.image} alt="" className="w-full h-64 md:h-80 object-cover rounded-[28px]" />
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-6">
              <Link to="/contact" className="rounded-full bg-white shadow-md px-6 py-3 text-sm md:text-base text-neutral-900">
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {svc.items.map(([name, desc]) => (
              <div key={name} className="rounded-xl bg-white border border-amber-500 shadow-md p-6">
                <div className="h-2 w-10 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded" />
                <div className="mt-4 text-lg font-semibold text-neutral-900">{name}</div>
                <p className="mt-2 text-neutral-700">{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12 text-center">
          <Link to="/offerings" className="inline-block rounded-full px-4 py-2 bg-neutral-900 text-white">Back to services</Link>
        </Reveal>
      </div>
    </div>
  )
}
