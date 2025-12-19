import PageHero from "../components/PageHero"
import CoverageGrid from "../components/CoverageGrid"
import TeamCard from "../components/TeamCard"
import QualitySafetySegments from "../components/QualitySafetySegments"
import Reveal from "../components/Reveal"

export default function About() {
  return (
    <div className="bg-white text-neutral-900 pb-20">
      <Reveal as="section" className="bg-white text-neutral-900">
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-12">
          <div className="relative">
            <img src="/about-bg.jpg" alt="Baraka operations" className="w-full h-72 md:h-96 object-cover rounded-[28px]" />
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-8">
              <div className="rounded-full bg-white shadow-md px-6 py-3 text-xl">
                Get to Know <span className="text-yellow-600 font-semibold">Us</span>
              </div>
            </div>
          </div>
          <div className="mt-16 grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl">A little bit about <span className="text-yellow-600 font-semibold">BARAKA</span></h2>
              <button className="mt-4 rounded-full px-4 py-2 bg-neutral-900 text-white">Say hello and tell us about your next project</button>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Your trusted & local partner</h3>
              <p className="mt-3 text-neutral-700">
                Baraka Traders and Contractors Limited is a wholly Zambian-owned company, registered on 10th April 2010, and
                incorporated under the Registration Act Cap 388.
              </p>
              <p className="mt-3 text-neutral-700">
                The company is young but vibrant, offering an integrated range of products and services tailored to meet customer needs.
                Baraka focuses on delivering quality products and services on time, while ensuring value for money.
              </p>
              <p className="mt-3 text-neutral-700">
                Baraka is associated with international manufacturing companies in South Africa, Europe, China, India, USA, and the UK,
                enabling access to high-quality products that are locally available.
              </p>
              <p className="mt-3 text-neutral-700">
                The company operates across Zambia, with most activities concentrated in the North-Western and Copperbelt Provinces, and
                specializes in Mechanical Engineering, Civil Works, Mining Construction, Road Construction, Housing, and Building Construction.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
      <div className="max-w-7xl mx-auto px-6 mt-10 space-y-10">
        <Reveal as="section" className="bg-white text-neutral-900 rounded-2xl p-8 md:p-10">
          <h2 className="text-3xl md:text-4xl font-semibold">Mission & Vision</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white border border-amber-500 p-6">
              <div className="font-semibold tracking-wide uppercase text-neutral-800">Mission</div>
              <p className="mt-3 text-neutral-700">
                To set the standard that will improve, promote, and build the image of the Zambian business environment by delivering
                value‑driven, competitive, and cost‑effective products and services on time.
              </p>
            </div>
            <div className="rounded-xl bg-white border border-amber-500 p-6">
              <div className="font-semibold tracking-wide uppercase text-neutral-800">Vision</div>
              <p className="mt-3 text-neutral-700">
                To become the largest and most preferred distributor and contractor to mining and industrial companies in Zambia,
                recognized for safe, high‑quality, and value‑added services across civil works, mechanical engineering, mining, and logistics.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6">
          </div>
          <div className="space-y-4" />
        </div>
        <Reveal className="mt-8">
          <h3 className="text-2xl font-semibold text-center mb-6">Quality, Safety & Environment</h3>
          <QualitySafetySegments />
        </Reveal>
        <Reveal className="grid md:grid-cols-2 gap-10">
          <div className="rounded-lg p-6 border border-neutral-200 bg-white">
            <h3 className="text-xl font-semibold">Legal Compliance</h3>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-neutral-700">
              <li>ZRA (TPIN: 1002006686)</li>
              <li>VAT</li>
              <li>NCC (Grades 4 & 5)</li>
              <li>NAPSA</li>
              <li>Workers Compensation</li>
              <li>PACRO</li>
              <li>ZPPA</li>
              <li>EIZ</li>
              <li>CEEC</li>
              <li>Insurance (Public & Employer Liability)</li>
            </ul>
          </div>
          <div className="rounded-lg p-6 border border-neutral-200 bg-white">
            <h3 className="text-xl font-semibold">Company Registration Details</h3>
            <ul className="mt-3 space-y-2 text-neutral-700">
              <li>Company Name: Baraka Traders and Contractors Limited</li>
              <li>Registration No: 83991</li>
              <li>TPIN: 1002006686</li>
              <li>Bank: Indo Zambia Bank Plc (Solwezi Branch)</li>
              <li>Account No: 0192030000262</li>
            </ul>
          </div>
        </Reveal>
        <Reveal className="mt-6">
          <h3 className="text-2xl font-semibold text-center text-yellow-600">Leadership Team</h3>
          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            {[
              {
                name: "Mr. Fredrick Katendi Ngomi",
                role: "Chief Executive Officer",
                email: "fredrick.ngomi@baraka.co.zm",
                phones: ["+260 967 234 619", "+260 977 234 619", "+260 958 724 009", "+260 961 234 619"],
                image: "/portraits/Mr Fredrick Katendi Ngomi.png"
              },
              {
                name: "Mr. Austin Ngomi",
                role: "Administration Director",
                email: "austin.ngomi@baraka.co.zm",
                phones: ["+260 980 049 714", "+260 955 234 619"],
                image: "/portraits/Mr Austin Ngomi.png"
              },
              {
                name: "Dr. Kasito Venus",
                role: "Senior Operations Managing Director",
                email: "kasito.venus@baraka.co.zm",
                phones: ["+260 966 863 694", "+260 965 846 944"],
                image: "/portraits/Dr Kasito Venus.png"
              },
              {
                name: "Mr. Kaluwaji Pythias",
                role: "Assistant Operations Managing Director",
                email: "kaluwaji.pythias@baraka.co.zm",
                phones: ["+260 967 258 086", "+260 969 703 838"],
                image: "/portraits/Mr Pythias Kaluwaji.png"
              },
              {
                name: "Dr. Malasha Geoffrey",
                role: "COO & Finance Director",
                email: "malasha.geoffrey@baraka.co.zm",
                phones: ["+260 961 383 496", "+260 963 920 777"],
                image: "/portraits/Dr. Geofrey Malasha.png"
              }
            ].map(d => (
              <TeamCard
                key={d.name}
                name={d.name}
                role={d.role}
                email={d.email}
                phones={d.phones}
                image={d.image}
                description="Responsible for strategic leadership and delivery of high-quality, value-driven services across Zambia."
              />
            ))}
          </div>
        </Reveal>
        <Reveal><CoverageGrid /></Reveal>
      </div>
    </div>
  )
}
