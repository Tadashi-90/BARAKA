import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PageHero from './components/PageHero'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Offerings from './pages/Offerings'
import Portfolio from './pages/Portfolio'
import ServiceDetail from './pages/ServiceDetail'
import BackToTop from './components/BackToTop'
import Contact from './pages/Contact'
import News from './pages/News'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-full bg-white text-neutral-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/offerings" element={<Offerings />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/projects" element={<Portfolio />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={
            <div className="py-32">
              <PageHero title="Not Found" />
              <div className="max-w-7xl mx-auto px-6 py-10 text-neutral-300">Page not found.</div>
            </div>
          } />
        </Routes>
        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  )
}
