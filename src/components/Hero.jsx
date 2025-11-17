import { useEffect, useRef } from 'react'
import profilePic from '../assets/profilePic.jpg'
import githubIcon from '../assets/mycollection/png/githubIcon.png'

const Hero = () => {
  const heroRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }
    if (textRef.current) {
      observer.observe(textRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToWorks = () => {
    const element = document.getElementById('works')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text" ref={textRef}>
            <div className="hero-greeting">
              <span className="greeting-line"></span>
              <span className="greeting-text">Hello, I'm</span>
            </div>
            
            <h1 className="hero-name">
              <span className="name-line">Abdulai Ishmeal</span>
              <span className="name-line">Sadique</span>
            </h1>
            
            <div className="hero-title">
              <span className="title-typing">&#60; Web Developer &#47; &#62;</span>
              <span className="title-cursor">|</span>
            </div>
            
            <p className="hero-description">
            Web Developer skilled in building responsive, user-focused websites using modern front-end and back-end technologies. 
            Eager to contribute to impactful digital projects and grow within a dynamic team.
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToWorks}>
                <span>View My Work</span>
                <span className="btn-glow"></span>
              </button>
              <a 
                href="https://github.com/snrman1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <img src={githubIcon} alt="GitHub" className="btn-icon" />
                <span>GitHub</span>
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">6+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">2+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Technologies</div>
              </div>
            </div>
          </div>

          <div className="hero-image" ref={heroRef}>
            <div className="image-wrapper">
              <div className="image-glow"></div>
              <img src={profilePic} alt="Abdulai Ishmeal Sadique" className="profile-image" />
              <div className="image-border"></div>
            </div>
            <div className="floating-shapes">
              <div className="shape shape-1"></div>
              <div className="shape shape-2"></div>
              <div className="shape shape-3"></div>
            </div>
          </div>
        </div>

        <div className="scroll-down">
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

