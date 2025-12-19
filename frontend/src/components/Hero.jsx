import React from "react"
import TypewriterLoop from "./TypewriterLoop"

export default function Hero() {
  return (
    <section className="relative">
      <div
        className="h-[560px] bg-center bg-cover"
        style={{
          backgroundImage: "url('/mining-bg-2.webp')"
        }}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(234,179,8,0.35),_transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(245,158,11,0.25),_transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-amber-600/10 to-neutral-900/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-28">
          <div className="max-w-3xl">
            <div className="h-[160px] md:h-[180px] overflow-hidden">
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight drop-shadow text-white">
                <TypewriterLoop
                  phrases={[
                    "See how integrated mining and construction logistics delivers for Baraka",
                    "Mechanical and civil engineering you can trust",
                    "Safely, on time, and within budget across Zambia"
                  ]}
                  speed={85}
                  deleteSpeed={65}
                  pauseMs={1600}
                />
              </h1>
            </div>
            <p className="mt-4 text-lg text-white/80 max-w-2xl">
              Baraka Traders and Contractors Limited integrates mining services, civil works, mechanical engineering, and transport logistics to keep projects moving safely, on time, and within budget across Zambia.
            </p>
            <button className="mt-6 px-4 py-2 rounded-md bg-white text-neutral-900">
              Explore Baraka services
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 -mb-px">
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="w-full h-56 block">
            <path d="M0,120 C360,200 1080,50 1440,120 L1440,220 L0,220 Z" fill="#ffffff" />
          </svg>
        </div>
      </div>
    </section>
  )
}
