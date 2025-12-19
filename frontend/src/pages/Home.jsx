import Hero from "../components/Hero"
import FeatureGrid from "../components/FeatureGrid"
import ServicesPreview from "../components/ServicesPreview"
import ClientsStrip from "../components/ClientsStrip"
import ContactCTA from "../components/ContactCTA"
import StatsBar from "../components/StatsBar"
import Testimonials from "../components/Testimonials"
import Reveal from "../components/Reveal"

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal><FeatureGrid /></Reveal>
      <section className="bg-white text-neutral-900 pt-16 md:pt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
          <div className="md:mt-8">
            <h2 className="text-3xl md:text-4xl font-semibold">
              See how truly integrated logistics delivers for Baraka Traders & Contractors Ltd
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-700">
              Learn more about Baraka’s integrated mining logistics powered by leaner loops,
              fewer port calls per service, and industry-leading hubs.
            </p>
          </div>
          <img src="/infinity.png" alt="Integrated logistics" className="h-96 md:h-[420px] w-full object-contain rounded-xl md:scale-105" />
        </div>
      </section>
      <Reveal><StatsBar /></Reveal>
      <Reveal><ServicesPreview /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><ClientsStrip /></Reveal>
      <Reveal><ContactCTA /></Reveal>
    </>
  )
}
