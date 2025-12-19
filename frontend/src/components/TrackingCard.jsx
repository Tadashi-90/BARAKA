import { useState } from "react"

const tabs = ["Tracking", "Schedules", "Local offices"]

export default function TrackingCard() {
  const [active, setActive] = useState(0)

  return (
    <div className="bg-white text-neutral-900 rounded-xl shadow-xl p-6 w-full max-w-xl">
      <div className="flex gap-6 border-b">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActive(i)}
            className={`pb-3 -mb-px ${active === i ? "border-b-2 border-amber-500 font-medium" : "text-neutral-500"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {active === 0 && (
          <form className="space-y-3">
            <label className="block text-sm">B/L, container number or parcel</label>
            <input
              className="w-full rounded-md border border-neutral-300 px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              placeholder="e.g., MSKU1234567"
            />
            <button className="rounded-md px-4 py-2 bg-neutral-900 text-white">Track</button>
          </form>
        )}
        {active === 1 && (
          <div className="text-sm text-neutral-600">Schedules search coming soon.</div>
        )}
        {active === 2 && (
          <div className="text-sm text-neutral-600">Find local offices near you coming soon.</div>
        )}
      </div>
    </div>
  )
}

