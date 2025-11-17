import htmlIcon from '../assets/mycollection/png/htmlIcon.png'
import cssIcon from '../assets/mycollection/png/cssIcon.png'
import jsIcon from '../assets/mycollection/png/jsIcon.png'
import reactIcon from '../assets/mycollection/png/reactIcon.png'
import bootstrapIcon from '../assets/mycollection/png/bootstrapIcon.png'
import jqueryIcon from '../assets/mycollection/png/jqueryIcon.png'
import nodejsIcon from '../assets/mycollection/png/nodejsIcon.png'
import expressjsIcon from '../assets/mycollection/png/expressjsIcon.png'
import phpIcon from '../assets/mycollection/png/phpIcon.png'
import mysqlIcon from '../assets/mycollection/png/mysqlIcon.png'
import mongodbIcon from '../assets/mycollection/png/mongodbIcon.png'
import gitIcon from '../assets/mycollection/png/gitIcon.png'
import githubIcon from '../assets/mycollection/png/githubIcon.png'

const About = () => {
  const skillIcons = {
    'HTML': htmlIcon,
    'CSS': cssIcon,
    'JavaScript': jsIcon,
    'React': reactIcon,
    'Bootstrap': bootstrapIcon,
    'jQuery': jqueryIcon,
    'Node.js': nodejsIcon,
    'Express': expressjsIcon,
    'PHP': phpIcon,
    'MySQL': mysqlIcon,
    'MongoDB': mongodbIcon,
    'Git': gitIcon,
    'GitHub': githubIcon
  }

  const skills = [
    { category: 'Front-End', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'jQuery'] },
    { category: 'Back-End', items: ['Node.js', 'Express', 'PHP'] },
    { category: 'Databases', items: ['MySQL', 'MongoDB'] },
    { category: 'Tools', items: ['Git', 'GitHub'] }
  ]

  const experiences = [
    {
      company: 'CSIR-Crops Research',
      role: 'Junior Software Engineer',
      period: 'Oct 2024 – Oct 2025',
      location: 'Kumasi, Ghana',
      description: 'Developed and maintained software modules following coding standards to ensure maintainability and quality.'
    },
    {
      company: 'MiQ IT SOLUTIONS',
      role: 'Front-End Developer',
      period: 'Jan 2025 – May 2025',
      location: 'Kumasi, Ghana',
      description: 'Led design and development of responsive front-end interfaces. Collaborated with cross-functional teams to deliver fast, robust features.'
    },
    {
      company: 'AmaliTech',
      role: 'Student Trainee',
      period: 'May 2024 – Aug 2024',
      location: 'Kumasi, Ghana',
      description: 'Completed an intensive training program focused on collaborative learning and software development.'
    },
    {
      company: 'CARISCA',
      role: 'Front-End Developer',
      period: 'Oct 2023 – Dec 2023',
      location: 'Kumasi, Ghana',
      description: 'Assisted in designing and implementing user interfaces. Gained hands-on experience in modern web development.'
    }
  ]

  const certifications = [
    'Data Structures and Algorithms - TestDome',
    'CSS3 Certification - Udemy',
    'Front-End Development - Great Learning'
  ]

  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">
            <span className="title-text">About Me</span>
            <span className="title-line"></span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              A web developer with hands-on experience in front-end and back-end development. 
              Passionate about building scalable applications and eager to contribute to remote software 
              engineering teams while sharpening skills in modern frameworks like React and Node.js.
            </p>
            
            <div className="education-card">
              <h3 className="card-title">Education</h3>
              <div className="education-item">
                <h4 className="edu-institution">Kwame Nkrumah University of Science and Technology</h4>
                <p className="edu-degree">BSc. Computer Science</p>
                <p className="edu-period">Jan 2020 – Nov 2024, Kumasi, Ghana</p>
                <p className="edu-courses">
                  <strong>Relevant Coursework:</strong> Data Structures & Algorithms, Software Engineering, 
                  Operating Systems, Discrete Mathematics, OOP
                </p>
              </div>
            </div>
          </div>

          <div className="about-skills">
            <h3 className="skills-title">Technical Skills</h3>
            <div className="skills-grid">
              {skills.map((skillGroup, index) => (
                <div key={index} className="skill-category">
                  <h4 className="skill-category-title">{skillGroup.category}</h4>
                  <div className="skill-items">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-tag">
                        {skillIcons[skill] && (
                          <img src={skillIcons[skill]} alt={skill} className="skill-icon" />
                        )}
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="experience-section">
          <h3 className="section-subtitle">Professional Experience</h3>
          <div className="timeline">
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="timeline-role">{exp.role}</h4>
                    <span className="timeline-period">{exp.period}</span>
                  </div>
                  <h5 className="timeline-company">{exp.company}</h5>
                  <p className="timeline-location">{exp.location}</p>
                  <p className="timeline-description">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="certifications-section">
          <h3 className="section-subtitle">Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-icon">✓</div>
                <p className="cert-text">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

