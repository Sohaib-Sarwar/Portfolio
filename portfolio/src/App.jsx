import { Suspense } from 'react'
import { LazyMotion, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import './App.css'
import './apple.css'

// The animation engine arrives after the page is already readable
const loadMotion = () => import('./lib/motionFeatures').then((mod) => mod.default)

const sections = [About, Experience, Projects, Skills, Contact]

function App() {
  return (
    <LazyMotion features={loadMotion} strict>
      {/* Honors the OS "reduce motion" setting for every framer-motion animation */}
      <MotionConfig reducedMotion="user">
        <div className="app">
          <a href="#main" className="skip-link">Skip to content</a>
          <CustomCursor />
          <Navbar />
          <main id="main">
            <Hero />
            {/* Each boundary wakes up on its own, so no single long task blocks input */}
            {sections.map((Section, i) => (
              <Suspense key={i}><Section /></Suspense>
            ))}
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
