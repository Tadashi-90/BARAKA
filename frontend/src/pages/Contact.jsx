// removed PageHero to use themed hero
import MapEmbed from "../components/MapEmbed"
import SupportHours from "../components/SupportHours"
import FAQ from "../components/FAQ"
import { useState } from "react"
import Reveal from "../components/Reveal"

export default function Contact() {
  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)
  const submit = async e => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = form.get("name")
    const email = form.get("email")
    const message = form.get("message")
    setLoading(true)
    try {
      const res = await fetch("http://localhost:5050/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      })
      setStatus(res.ok ? "Message sent" : "Failed to send")
    } catch {
      setStatus("Failed to send")
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="bg-white text-neutral-900 pb-20">
      <section className="relative bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600">
        <div className="max-w-7xl mx-auto px-6 py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-1 text-white">
              <span className="h-2 w-2 rounded-full bg-white" />
              Contact
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-white">Contact Us</h1>
            <p className="mt-3 text-white/90 max-w-3xl mx-auto">
              Reach out and tell us about your next project — we’ll respond promptly with the right team and plan.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="w-full h-28">
            <path d="M0,80 C360,150 1080,30 1440,90 L1440,140 L0,140 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>
      <Reveal className="max-w-7xl mx-auto px-6 mt-10 grid md:grid-cols-2 gap-10">
        <div className="space-y-6 text-neutral-300">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-lg p-6 border border-amber-500 bg-white shadow-md">
              <h3 className="text-xl font-semibold text-neutral-900">Head Office – Solwezi</h3>
              <div className="mt-3 text-neutral-800">Plot No. 160, Kazomba, Road 6 AHF</div>
              <div className="text-neutral-800">P.O. Box: 110029, Solwezi, Zambia</div>
              <div className="mt-3 grid grid-cols-1 gap-1">
                <span className="text-neutral-800">+260 967 258 086</span>
                <span className="text-neutral-800">+260 969 703 838</span>
                <span className="text-neutral-800">+260 958 724 009</span>
                <span className="text-neutral-800">+260 980 049 714</span>
                <span className="text-neutral-800">+260 957 245 806</span>
              </div>
              <div className="mt-3 text-neutral-800 break-words">baraco54@yahoo.co.uk</div>
              <div className="text-neutral-800 break-words">barakatradersandcontractorsltd@gmail.com</div>
            </div>
            <div className="rounded-lg p-6 border border-amber-500 bg-white shadow-md">
              <h3 className="text-xl font-semibold text-neutral-900">Copperbelt Office – Kalulushi</h3>
              <div className="mt-3 text-neutral-800">Sub D588, Isoka Street, Kalulushi</div>
              <div className="mt-3 grid grid-cols-1 gap-1">
                <span className="text-neutral-800">+260 966 863 694</span>
                <span className="text-neutral-800">+260 965 846 944</span>
                <span className="text-neutral-800">+260 961 234 619</span>
              </div>
              <div className="mt-3 text-neutral-800 break-words">barakatradersandcontractorsltd@gmal.com</div>
            </div>
          </div>
        </div>
        <form onSubmit={submit} className="bg-white rounded-lg p-6 border border-amber-500 shadow-md space-y-4">
          <div>
            <label className="block text-sm text-neutral-700">Name</label>
            <input name="name" className="w-full rounded-md bg-white border border-neutral-300 px-3 py-2 text-neutral-900" required />
          </div>
          <div>
            <label className="block text-sm text-neutral-700">Email</label>
            <input name="email" type="email" className="w-full rounded-md bg-white border border-neutral-300 px-3 py-2 text-neutral-900" required />
          </div>
          <div>
            <label className="block text-sm text-neutral-700">Message</label>
            <textarea name="message" rows="5" className="w-full rounded-md bg-white border border-neutral-300 px-3 py-2 text-neutral-900" required />
          </div>
          <button disabled={loading} className="rounded-full px-4 py-2 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white">
            {loading ? "Sending..." : "Send"}
          </button>
          {status && <div className="text-sm text-neutral-700">{status}</div>}
        </form>
      </Reveal>
      <Reveal><MapEmbed /></Reveal>
      <Reveal><SupportHours /></Reveal>
      <Reveal><FAQ
        items={[
          { q: "What services does Baraka provide?", a: "Construction & civil works, mechanical & engineering, mining services, transport & logistics, and labour hire." },
          { q: "Where do you operate?", a: "Across Zambia with strong presence in North-Western and Copperbelt Provinces." },
          { q: "How can we request a quote?", a: "Use the contact form above or email barakatradersandcontractorsltd@gmail.com for detailed quotations." },
          { q: "Do you follow HSE standards?", a: "Yes. We adhere to ISO 9001 and ISO 14001 standards with strict HSE practices." }
        ]}
      /></Reveal>
    </div>
  )
}
