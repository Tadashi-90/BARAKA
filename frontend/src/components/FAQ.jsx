import { useState } from "react"

export default function FAQ({ items = [] }) {
  const [open, setOpen] = useState(0)
  const toggle = (i) => setOpen(open === i ? null : i)
  return (
    <section className="bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-center">FAQs</h2>
        <div className="mt-8 space-y-4">
          {items.map((it, i) => (
            <div key={it.q} className="rounded-lg border border-amber-500 bg-white shadow-md">
              <button
                onClick={() => toggle(i)}
                className="w-full text-left px-5 py-4 flex items-center justify-between"
              >
                <span className="font-medium text-neutral-900">{it.q}</span>
                <span className="h-6 w-6 rounded-full bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-600 text-white flex items-center justify-center">
                  {open === i ? "-" : "+"}
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-neutral-700">
                  {it.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
