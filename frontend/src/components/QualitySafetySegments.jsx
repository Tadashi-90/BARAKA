export default function QualitySafetySegments() {
  const segments = [
    {
      title: "Quality Assurance",
      desc:
        "Compliance with BS EN ISO 9001 and continuous improvement focused on customer satisfaction."
    },
    {
      title: "Environmental Stewardship",
      desc:
        "Conservation of resources with adherence to ISO 14001 and national environmental regulations."
    },
    {
      title: "Safety Practices",
      desc:
        "Hazard awareness, PPE usage, and robust safety control systems across sites and operations."
    },
    {
      title: "Regulatory Compliance",
      desc:
        "Alignment with applicable industry standards and statutory requirements across Zambia."
    }
  ]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-2xl border border-neutral-200 p-6 md:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-1 text-sm">
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600" />
            Key Standards
          </div>
          <div className="mt-6 grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
            {segments.map(s => (
              <div key={s.title} className="p-4 md:p-6">
                <div className="text-lg font-semibold">{s.title}</div>
                <p className="mt-2 text-neutral-700">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

