import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Works from './components/Works'
import Contact from './components/Contact'
import './index.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'works', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }

      // Update scroll indicator
      const scrollLine = document.querySelector('.scroll-line')
      if (scrollLine) {
        const windowHeight = window.innerHeight
        const documentHeight = document.documentElement.scrollHeight
        const scrollTop = window.scrollY
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100
        scrollLine.style.width = `${scrollPercent}%`
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial call
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <div className="background-gradient"></div>
      <div className="grid-overlay"></div>
      
      <Header activeSection={activeSection} />
      
      <main>
        <Hero />
        <About />
        <Works />
        <Contact />
      </main>

      <div className="scroll-indicator">
        <div className="scroll-line"></div>
      </div>
    </div>
  )
}

export default App

