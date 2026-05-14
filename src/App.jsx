import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5] font-sans">
      {/* Fixed sidebar / mobile top bar */}
      <Sidebar />

      {/* Main scrollable content — offset on desktop to clear the sidebar */}
      <main>
        <Hero />

        {/* Thin section divider */}
        <div className="h-px w-full bg-[#2a2a2a]/40 lg:ml-[200px]" aria-hidden="true" />

        <About />

        <Projects />

        <Contact />

        <Footer />
      </main>
    </div>
  )
}
