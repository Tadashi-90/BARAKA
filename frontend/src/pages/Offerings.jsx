import ProcessSteps from "../components/ProcessSteps"
import BrochureCTA from "../components/BrochureCTA"
import ServiceCard from "../components/ServiceCard"
import Reveal from "../components/Reveal"
import ProductCarousel from "../components/ProductCarousel"

const sections = [
  {
    title: "Construction & Civil Works",
    items: [
      "General building and housing construction",
      "Commercial construction",
      "Road construction, rehabilitation & resurfacing",
      "Road routine maintenance, pavements & drainage",
      "Earthworks and concrete slabs",
      "Culvert installation",
      "Warehousing construction",
      "Site establishment and supervision"
    ]
  },
  {
    title: "Mechanical & Engineering Services",
    items: [
      "Mechanical engineering works",
      "Fabrication of steel structures",
      "Industrial motor installation, repair & maintenance",
      "Industrial engine refurbishing and overhaul",
      "Pumps installation, repair & pipe works",
      "Valves and pneumatic systems repairs",
      "Line boring"
    ]
  },
  {
    title: "Mining Services",
    items: [
      "Mining development (primary & secondary)",
      "Long hole drilling (LHD)",
      "Underground and surface mining contracts",
      "Tailings Leach Plant (TLP) works",
      "Cyclones supply and maintenance",
      "Mining excavator maintenance",
      "Mining haulage and production maintenance"
    ]
  },
  {
    title: "Transport & Logistics",
    items: [
      "Transportation of mining goods, ore, fertilizer, cement, lime, crushed stone, sand",
      "Nationwide and cross-border logistics",
      "Fleet and haulage management"
    ]
  },
  {
    title: "Labour Hire",
    items: ["Electricians", "Boilermakers", "Welders", "Fitters", "Riggers and assistants"]
  }
]

const products = [
  "Pumps, valves, gears, bearings, shafts",
  "Electrical motors, generators, control panels",
  "Mining equipment and spares",
  "Conveyor belts, gearboxes",
  "Locomotive spares",
  "Steel products (pipes, flanges, gratings)",
  "PPE and safety equipment",
  "Chemicals (industrial & analytical)",
  "Food supplies (for industrial sites)",
  "Paints and corrosion protection materials"
]

export default function Offerings() {
  return (
    <div className="bg-white text-neutral-900 pb-20">
      <Reveal as="section" className="relative bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold text-white text-center">Integrated Services & Supplies</h1>
            <p className="mt-4 text-white/90">
              Comprehensive civil works, mechanical engineering, mining services, logistics and labour hire — delivered safely,
              on time, and with measurable value across Zambia.
            </p>
            <button className="mt-6 rounded-full px-4 py-2 bg-white text-neutral-900">Discover More</button>
          </div>
          <div className="relative">
            <div className="absolute -left-10 -top-6 h-12 w-28 rounded-full bg-white/50 blur-sm" />
            <div className="absolute left-8 -top-10 h-24 w-24 rounded-full bg-white/30 blur-lg" />
            <div
              className="relative overflow-hidden bg-white/20 backdrop-blur mx-auto max-w-xs md:max-w-sm h-[231px] md:h-[375px] mb-8"
              style={{ borderRadius: "62% 38% 58% 42% / 50% 60% 60% 55%" }}
            >
              <img src="/construction.webp" alt="Baraka construction" className="h-full w-full object-cover" />
              <div className="absolute -top-4 -left-4 rounded-full bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow">
                20+ Years
              </div>
              <div className="absolute bottom-4 -left-4 rounded-full bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow">
                50+ Projects
              </div>
              <div className="absolute bottom-4 -right-4 rounded-full bg-white px-3 py-2 text-sm font-semibold text-neutral-900 shadow">
                2.8k Clients
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="w-full h-28">
            <path d="M0,80 C360,150 1080,30 1440,90 L1440,140 L0,140 Z" fill="#ffffff" />
          </svg>
        </div>
      </Reveal>
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <h3 className="text-2xl font-semibold text-center">Explore Our Services</h3>
        <Reveal className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map(s => (
            <ServiceCard
              key={s.title}
              title={s.title}
              items={s.items}
              icon={
                s.title.includes("Construction") ? "helmet" :
                s.title.includes("Mechanical") ? "gear" :
                s.title.includes("Mining") ? "pickaxe" :
                s.title.includes("Transport") ? "truck" : "users"
              }
            />
          ))}
        </Reveal>
        <h3 className="text-2xl font-semibold mt-12 text-center">Explore Our Products & Supplies</h3>
        <Reveal className="mt-6">
          <ProductCarousel items={products} />
        </Reveal>
        <Reveal><ProcessSteps /></Reveal>
        <Reveal><BrochureCTA /></Reveal>
      </div>
    </div>
  )
}
