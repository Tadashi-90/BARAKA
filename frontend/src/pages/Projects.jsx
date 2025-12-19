import PageHero from "../components/PageHero"
import ProjectGallery from "../components/ProjectGallery"
import ClientLogos from "../components/ClientLogos"
import Reveal from "../components/Reveal"

const clients = [
  "Road Development Agency (RDA – North Western Province)",
  "Nitrogen Chemicals of Zambia (NCZ)",
  "Ndola Lime Zambia Limited",
  "Dangote Industries Zambia",
  "School classroom blocks (Mutanda, Likungu, Lusala, Kaula)",
  "Health posts and institutional buildings",
  "Road rehabilitation & drainage projects"
]

export default function Projects() {
  return (
    <div className="pb-20">
      <PageHero
        title="Projects & Clients"
        images={["/construction.webp", "/civil-work.webp", "/civil-work-2.jpg"]}
      />
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <Reveal className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map(c => (
            <div key={c} className="rounded-lg p-6 border border-neutral-800 bg-neutral-900/40">
              <div className="h-2 w-10 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-700 rounded" />
              <p className="mt-4 text-neutral-300">{c}</p>
            </div>
          ))}
        </Reveal>
        <Reveal><ProjectGallery /></Reveal>
        <Reveal><ClientLogos /></Reveal>
      </div>
    </div>
  )
}
