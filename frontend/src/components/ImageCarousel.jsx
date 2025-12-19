import { useEffect, useState } from "react"

export default function ImageCarousel({ images = [], interval = 4000 }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!images.length) return
    const id = setInterval(() => setIndex(i => (i + 1) % images.length), interval)
    return () => clearInterval(id)
  }, [images, interval])
  const prev = () => setIndex(i => (i - 1 + images.length) % images.length)
  const next = () => setIndex(i => (i + 1) % images.length)
  return (
    <div className="relative rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900/40">
      <div className="aspect-[16/6]">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 pb-3">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
          />
        ))}
      </div>
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/70 text-neutral-900 px-3 py-1">‹</button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/70 text-neutral-900 px-3 py-1">›</button>
    </div>
  )
}

