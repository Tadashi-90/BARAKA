import FeatureShowcaseCard from "./FeatureShowcaseCard"

export default function FeatureGrid() {
  const features = [
    { title: "Customer Focus", desc: "Solutions tailored to client needs across Zambia.", variant: "blue" },
    { title: "Quality Assurance", desc: "Commitment to high standards and continuous improvement.", variant: "white" },
    { title: "Safety & Environment", desc: "Strict HSE practices and regulatory compliance.", variant: "gray" },
    { title: "Cost Efficiency", desc: "Value-driven, competitive, and on-time delivery.", variant: "black" }
  ]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="py-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold">Our Service Values</h2>
          <p className="mt-2 text-neutral-600">Professional delivery, safety-first operations, and measurable outcomes</p>
        </div>
        <div className="py-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => (
            <FeatureShowcaseCard key={f.title} title={f.title} desc={f.desc} variant={f.variant} />
          ))}
        </div>
      </div>
    </section>
  )
}
