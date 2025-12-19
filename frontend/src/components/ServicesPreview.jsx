import { Link } from "react-router-dom"
import ServiceCard from "./ServiceCard"

export default function ServicesPreview() {
  const items = [
    "Construction & Civil Works",
    "Mechanical & Engineering",
    "Mining Services",
    "Transport & Logistics",
    "Labour Hire"
  ]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl md:text-4xl font-semibold">Our Services</h2>
          <Link to="/offerings" className="rounded-md px-4 py-2 bg-neutral-900 text-white">See all</Link>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(i => (
            <ServiceCard
              key={i}
              title={i}
              items={["Professional delivery", "Safety-first operations", "Competitive pricing"]}
              icon={
                i.includes("Construction") ? "helmet" :
                i.includes("Mechanical") ? "gear" :
                i.includes("Mining") ? "pickaxe" :
                i.includes("Transport") ? "truck" : "users"
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}
