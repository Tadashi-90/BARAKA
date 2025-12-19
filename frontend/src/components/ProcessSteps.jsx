export default function ProcessSteps() {
  const steps = [
    {
      t: "Inquiry",
      d: "Discovery call, site assessment and requirements capture.",
      pts: ["Scope brief", "Constraints & risks", "Success criteria"]
    },
    {
      t: "Planning",
      d: "Method statement, schedule, resourcing and HSE plan.",
      pts: ["Work breakdown & timeline", "Procurement plan", "HSE controls"]
    },
    {
      t: "Mobilization",
      d: "Permits, site establishment and team/equipment deployment.",
      pts: ["Permits & inductions", "Yard to site logistics", "Readiness checks"]
    },
    {
      t: "Execution",
      d: "Daily operations with QA/QC, HSE monitoring and reporting.",
      pts: ["QA/QC inspections", "Daily HSE toolbox", "Progress reports"]
    },
    {
      t: "Handover",
      d: "Commissioning, walkthrough, documentation and training.",
      pts: ["Final checks & sign‑off", "As‑built docs", "Warranty & training"]
    }
  ]
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold text-center">How We Deliver</h3>
        <div className="mt-10 relative">
          <div className="absolute left-0 right-0 top-6 h-1 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded" />
          <div className="grid md:grid-cols-5 gap-6">
            {steps.map((s, idx) => (
              <div key={s.t} className="relative bg-white rounded-xl border border-amber-500 shadow-sm p-6 pt-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-600 text-white text-sm font-semibold flex items-center justify-center">
                  {idx + 1}
                </div>
                <div className="text-lg font-semibold">{s.t}</div>
                <div className="mt-2 text-neutral-700">{s.d}</div>
                <ul className="mt-3 space-y-1 text-sm text-neutral-700">
                  {s.pts.map(p => (
                    <li key={p} className="flex items-start">
                      <span className="mt-1 mr-2 h-1.5 w-1.5 rounded-full bg-amber-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
