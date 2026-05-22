import './App.css'
import Particles from './components/Particles'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Differentials from './components/Differentials'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505]">
      <Particles />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certificates />
          <Differentials />
          <Contact />
        </main>
      </div>
    </div>
  )
}
