import { Particles, Navbar } from './components'
import { Hero, About, Experience, Education, Skills, Portfolio, Contact, Footer } from './sections'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 overflow-x-hidden">
      <Particles />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
