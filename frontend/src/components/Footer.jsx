import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400">
      <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-700" />
            <span className="text-white">Baraka Traders & Contractors Ltd</span>
          </div>
          <p className="mt-3 text-sm">Plot No. 160, Kazomba, Road 6 AHF, Solwezi</p>
          <p className="text-sm">Sub D588, Isoka Street, Kalulushi</p>
          <p className="mt-3 text-sm">barakatradersandcontractorsltd@gmail.com</p>
          <p className="text-sm">+260 967 258 086</p>
        </div>
        <div>
          <h4 className="text-white font-semibold">Navigation</h4>
          <ul className="mt-3 space-y-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About Company</Link></li>
            <li><Link to="/offerings" className="hover:text-white">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-white">Portfolio</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold">Offerings</h4>
          <ul className="mt-3 space-y-2">
            <li><Link to="/offerings" className="hover:text-white">Products & Supplies</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2">
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
            <li><a href="mailto:baraco54@yahoo.co.uk" className="hover:text-white">baraco54@yahoo.co.uk</a></li>
            <li><a href="mailto:barakatradersandcontractorsltd@gmail.com" className="hover:text-white">barakatradersandcontractorsltd@gmail.com</a></li>
            <li><a href="tel:+260969703838" className="hover:text-white">+260 969 703 838</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-neutral-400">
          <div>© {new Date().getFullYear()} All rights reserved</div>
          <div className="mt-2">Developed and Maintained by Great Expectations</div>
        </div>
      </div>
    </footer>
  )
}
