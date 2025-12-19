import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = open ? "hidden" : prev || ""
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])
  return (
    <header className="sticky top-0 z-[2000] bg-white backdrop-blur border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Baraka logo"
                className="h-12 w-auto object-contain"
              />
              <span className="text-xl md:text-2xl font-medium tracking-wide text-yellow-600 uppercase">Baraka</span>
            </Link>
          </div>
          <nav className="hidden md:flex md:flex-1 items-center justify-center gap-6 text-sm">
            <Link className="text-yellow-600 hover:text-black" to="/">Home</Link>
            <Link className="text-yellow-600 hover:text-black" to="/about">About</Link>
            <Link className="text-yellow-600 hover:text-black" to="/offerings">Services</Link>
            <Link className="text-yellow-600 hover:text-black" to="/portfolio">Portfolio</Link>
            <Link className="text-yellow-600 hover:text-black" to="/news">News</Link>
            <Link className="text-yellow-600 hover:text-black" to="/contact">Contact</Link>
          </nav>
          <div className="flex items-center gap-4 text-sm md:hidden">
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="h-9 w-9 rounded-md border border-neutral-300 flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-900">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className={`${open ? "" : "hidden"} fixed inset-0 z-[9999]`}>
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/40"
        />
        <aside className={`fixed top-0 left-0 z-[10000] w-80 max-w-[85vw] h-screen bg-white border-r border-neutral-200 shadow-2xl rounded-r-2xl transform transition-transform duration-300 ease-out overflow-y-auto ${open ? "translate-x-0" : "-translate-x-full"}`}>
            <div className="p-4 flex items-center justify-between border-b border-neutral-200">
              <span className="text-yellow-600 font-semibold uppercase">Baraka</span>
              <button onClick={() => setOpen(false)} className="h-8 w-8 rounded-md border border-neutral-300 flex items-center justify-center" aria-label="Close">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-900">
                  <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="p-4 space-y-3 text-sm text-left">
              <Link onClick={() => setOpen(false)} className="block text-yellow-600 hover:text-black" to="/">Home</Link>
              <Link onClick={() => setOpen(false)} className="block text-yellow-600 hover:text-black" to="/about">About</Link>
              <Link onClick={() => setOpen(false)} className="block text-yellow-600 hover:text-black" to="/offerings">Services</Link>
              <Link onClick={() => setOpen(false)} className="block text-yellow-600 hover:text-black" to="/portfolio">Portfolio</Link>
              <Link onClick={() => setOpen(false)} className="block text-yellow-600 hover:text-black" to="/news">News</Link>
              <Link onClick={() => setOpen(false)} className="block text-yellow-600 hover:text-black" to="/contact">Contact</Link>
              <button
                onClick={() => setOpen(false)}
                className="mt-4 inline-block rounded-full px-4 py-2 bg-neutral-200 text-neutral-900 hover:bg-neutral-300"
              >
                Cancel
              </button>
            </nav>
        </aside>
      </div>
    </header>
  )
}
