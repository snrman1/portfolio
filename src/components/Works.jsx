import htmlIcon from '../assets/mycollection/png/htmlIcon.png'
import cssIcon from '../assets/mycollection/png/cssIcon.png'
import jsIcon from '../assets/mycollection/png/jsIcon.png'
import reactIcon from '../assets/mycollection/png/reactIcon.png'
import nodejsIcon from '../assets/mycollection/png/nodejsIcon.png'
import expressjsIcon from '../assets/mycollection/png/expressjsIcon.png'
import phpIcon from '../assets/mycollection/png/phpIcon.png'
import mysqlIcon from '../assets/mycollection/png/mysqlIcon.png'
import mongodbIcon from '../assets/mycollection/png/mongodbIcon.png'
import githubIcon from '../assets/mycollection/png/githubIcon.png'

const Works = () => {
  const techIcons = {
    'HTML': htmlIcon,
    'CSS': cssIcon,
    'JavaScript': jsIcon,
    'React': reactIcon,
    'Node.js': nodejsIcon,
    'Express': expressjsIcon,
    'PHP': phpIcon,
    'MySQL': mysqlIcon,
    'MongoDB': mongodbIcon,
    'HTML/CSS': htmlIcon
  }

  const projects = [
    {
      title: 'Megamind POS',
      description: 'Web-based POS system for managing sales and inventory with comprehensive reporting features.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      category: 'Full-Stack',
      link: 'https://github.com/snrman1/POS-sytem',
      github: 'https://github.com/snrman1/POS-sytem'
    },
    {
      title: 'The RAI',
      description: 'Modern landing page for The Richard Asare Initiative with smooth animations and responsive design.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Front-End',
      link: 'https://snrman1.github.io/rai/',
      github: 'https://github.com/snrman1/rai'
    },
    {
      title: 'Agile Research Consult',
      description: 'A simple landing page for Agile Research Consult with smooth animations and responsive design.',
      technologies: ['HTML', 'CSS', 'JavaScript','PHP'],
      category: 'Full-Stack',
      link: 'http://agileresearchconsult.com/',
      github: 'https://github.com/snrman1'
    },
    {
      title: 'CRI Booking',
      description: 'Booking platform for CSIR-CRI to manage appointments and auditorium reservations efficiently.',
      technologies: ['Node.js', 'Express', 'MySQL', 'HTML/CSS'],
      category: 'Full-Stack',
      link: 'https://github.com/snrman1/CSIR-CRI-Booking',
      github: 'https://github.com/snrman1/CSIR-CRI-Booking'
    },
    {
      title: 'FundUs',
      description: 'Donation and crowdfunding platform supporting various causes with secure payment integration.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
      category: 'Full-Stack',
      link: 'https://github.com/snrman1/FundUs',
      github: 'https://github.com/snrman1/FundUs'
    },
    {
      title: 'Chat Hive',
      description: 'Anonymous chat application using session-based IDs for privacy with real-time messaging.',
      technologies: ['Node.js', 'Socket.io', 'JavaScript'],
      category: 'Back-End',
      link: 'https://github.com/snrman1/ChatHive',
      github: 'https://github.com/snrman1/ChatHive'
    }
  ]

  return (
    <section id="works" className="works">
      <div className="section-container">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">
            <span className="title-text">My Works</span>
            <span className="title-line"></span>
          </h2>
          <p className="section-subtitle-text">
            A collection of projects showcasing my skills and passion for web development
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-card-inner">
                <div className="project-header">
                  <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
                  <div className="project-category">{project.category}</div>
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {techIcons[tech] && (
                        <img src={techIcons[tech]} alt={tech} className="tech-icon" />
                      )}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <span>Live Demo</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </a>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <img src={githubIcon} alt="GitHub" className="github-link-icon" />
                    <span>GitHub</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="project-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Works

