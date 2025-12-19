import { useEffect, useState } from "react"

export default function PageHero({ title, subtitle, image, images = [], children }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!images?.length) return
    const id = setInterval(() => setIndex(i => (i + 1) % images.length), 4000)
    return () => clearInterval(id)
  }, [images])
  const prev = () => setIndex(i => (i - 1 + images.length) % images.length)
  const next = () => setIndex(i => (i + 1) % images.length)
  return (
    <div className="relative">
      <div className="relative bg-center bg-cover min-h-[640px]">
        {!!images?.length && (
          <div className="absolute inset-0">
            {images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        )}
        {!images?.length && image && (
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{ backgroundImage: `url('${image}')` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/25 via-yellow-600/20 to-neutral-900/60" />
        <div className="max-w-7xl mx-auto px-6 py-32 pb-12 relative">
          <h1 className="text-4xl md:text-5xl font-semibold">{title}</h1>
          {subtitle && <p className="mt-3 text-white/80">{subtitle}</p>}
          {children && (
            <div className="mt-6 max-w-3xl space-y-4 text-white/90">
              {children}
            </div>
          )}
        </div>
        {!!images?.length && (
          <>
            <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
                />
              ))}
            </div>
            <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/70 text-neutral-900 px-3 py-1">‹</button>
            <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/70 text-neutral-900 px-3 py-1">›</button>
          </>
        )}
      </div>
    </div>
  )
}
