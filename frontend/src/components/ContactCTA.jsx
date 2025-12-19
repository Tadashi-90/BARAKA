import { Link } from "react-router-dom"

export default function ContactCTA() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 flex items-center justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900">Ready to work with Baraka?</h2>
          <p className="mt-2 text-neutral-700">Talk to our team about your next project.</p>
        </div>
        <Link to="/contact" className="rounded-md px-4 py-2 bg-neutral-900 text-white">Contact Us</Link>
      </div>
    </section>
  )
}

