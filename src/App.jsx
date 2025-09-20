import React, { useState, useEffect } from 'react';
import './App.css';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h2>Kumaran</h2>
          </div>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <a 
                className={activeSection === 'home' ? 'active' : ''} 
                onClick={() => scrollToSection('home')}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={activeSection === 'about' ? 'active' : ''} 
                onClick={() => scrollToSection('about')}
              >
                About
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={activeSection === 'skills' ? 'active' : ''} 
                onClick={() => scrollToSection('skills')}
              >
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={activeSection === 'experience' ? 'active' : ''} 
                onClick={() => scrollToSection('experience')}
              >
                Experience
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={activeSection === 'projects' ? 'active' : ''} 
                onClick={() => scrollToSection('projects')}
              >
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={activeSection === 'contact' ? 'active' : ''} 
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </a>
            </li>
          </ul>
          <div 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Web Developer & UI/UX Designer</h1>
          <p>Building responsive, user-friendly interfaces with modern technologies</p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => scrollToSection('projects')}>View My Work</button>
            <button className="btn secondary" onClick={() => scrollToSection('contact')}>Contact Me</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <span>Profile Image</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Web Developer and UI/UX Designer with hands-on experience in React.js, Node.js, MongoDB, and Python Flask, 
                complemented by strong design expertise using Figma. Skilled in building responsive, user-friendly interfaces 
                and deploying scalable full-stack web solutions with a focus on performance optimization.
              </p>
              <p>
                Experienced in problem-solving, cross-functional teamwork, and delivering end-to-end projects that balance 
                functionality with modern UI/UX design.
              </p>
              <div className="about-details">
                <div className="detail-item">
                  <strong>Email:</strong> kumaran18112004@gmail.com
                </div>
                <div className="detail-item">
                  <strong>Phone:</strong> +91 6380307296
                </div>
                <div className="detail-item">
                  <strong>Location:</strong> Kanchipuram, willing to relocate
                </div>
                <div className="detail-item">
                  <strong>Education:</strong> Bachelor's Degree in Computer Science, Madras Christian College (2022-2025)
                </div>
              </div>
            </div>
            <div className="about-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i> GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin"></i> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skill-items">
                <span className="skill-item">JavaScript</span>
                <span className="skill-item">Python</span>
                <span className="skill-item">Java</span>
                <span className="skill-item">PHP</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Frameworks & Libraries</h3>
              <div className="skill-items">
                <span className="skill-item">React.js</span>
                <span className="skill-item">Flask</span>
                <span className="skill-item">Node.js</span>
                <span className="skill-item">Express.js</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Databases</h3>
              <div className="skill-items">
                <span className="skill-item">MySQL</span>
                <span className="skill-item">MongoDB</span>
                <span className="skill-item">SQL</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Tools & Platforms</h3>
              <div className="skill-items">
                <span className="skill-item">Git</span>
                <span className="skill-item">GitHub</span>
                <span className="skill-item">Vercel</span>
                <span className="skill-item">Figma</span>
                <span className="skill-item">Microsoft Office</span>
                <span className="skill-item">Flutter</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Core Skills</h3>
              <div className="skill-items">
                <span className="skill-item">REST API Integration</span>
                <span className="skill-item">Responsive Web Design</span>
                <span className="skill-item">Performance Optimization</span>
                <span className="skill-item">Data Visualization</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="container">
          <h2 className="section-title">Experience & Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>User Interface and User Experience Designer</h3>
                <h4>Dewall Street Private LTD</h4>
                <span className="date">May 2024 – June 2024</span>
                <ul>
                  <li>Completed a 1-month internship focused on design principles, colour theory, and UI/UX fundamentals</li>
                  <li>Gained hands-on experience in using Figma for designing website and mobile application prototypes</li>
                  <li>Successfully cloned and redesigned a website with improved user experience features</li>
                </ul>
                <div className="tools">
                  <strong>Tool Used:</strong> Figma
                </div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>Bachelor's Degree in Computer Science</h3>
                <h4>Madras Christian College</h4>
                <span className="date">2022 – 2025</span>
              </div>
            </div>
          </div>

          <div className="certifications">
            <h3>Certifications</h3>
            <div className="certs-grid">
              <div className="cert-item">Great Learning – HTML and CSS</div>
              <div className="cert-item">LinkedIn – JavaScript, Figma for Beginners</div>
              <div className="cert-item">Great Learning – Big Data Analytics and SQL</div>
              <div className="cert-item">Google Workshop – 2-Day Workshop on Machine Learning and Python Basics (MCC)</div>
              <div className="cert-item">YouTube – React.js, Python, MySQL, and MongoDB</div>
            </div>
          </div>

          <div className="languages">
            <h3>Languages</h3>
            <div className="lang-items">
              <div className="lang-item">
                <span>Tamil</span>
                <div className="proficiency">
                  <div className="proficiency-bar native"></div>
                </div>
              </div>
              <div className="lang-item">
                <span>English - Fluent</span>
                <div className="proficiency">
                  <div className="proficiency-bar fluent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3>Cloned Website with Enhanced User Experience</h3>
              <p>Individual project focused on cloning and redesigning the Tasmanian Helicopters website to improve UI/UX.</p>
              <ul>
                <li>Implemented smooth animations and modern design elements</li>
                <li>Resulted in a more engaging and user-friendly interface</li>
              </ul>
            </div>
            <div className="project-card">
              <h3>E-commerce Website (Full Stack)</h3>
              <p>Designed and developed a full-stack e-commerce platform from scratch using React.js, Node.js, and MySQL.</p>
              <ul>
                <li>Implemented core modules: product catalog, product details, shopping cart, and checkout system</li>
                <li>Integrated responsive layouts for cross-device compatibility</li>
                <li>Deployed on Vercel for production-ready hosting</li>
                <li>Built with scalability in mind for future integrations</li>
              </ul>
              <div className="tech-stack">
                <span>React.js</span>
                <span>Node.js</span>
                <span>MySQL</span>
                <span>Vercel</span>
              </div>
            </div>
            <div className="project-card">
              <h3>Interactive Admin Dashboard with Data Visualization</h3>
              <p>Developed a responsive admin dashboard using React.js to track sales and product performance.</p>
              <ul>
                <li>Implemented real-time analytics and data visualization using charts, graphs, and tables</li>
                <li>Designed reusable UI/UX components ensuring scalability and consistency</li>
                <li>Integrated dynamic navigation and state management for smooth user interaction</li>
                <li>Deployed on Vercel for optimized performance</li>
              </ul>
              <div className="tech-stack">
                <span>React.js</span>
                <span>Data Visualization</span>
                <span>Vercel</span>
              </div>
            </div>
            <div className="project-card">
              <h3>User Chatbot with Python Flask and LLaMA Model</h3>
              <p>Final-year project focused on building a user query chatbot using Python Flask as the backend.</p>
              <ul>
                <li>Integrated LLaMA open-source model (Meta) via API fetch method</li>
                <li>Designed to handle diverse user prompts</li>
                <li>Built with scalable API integration for accurate and responsive query handling</li>
              </ul>
              <div className="tech-stack">
                <span>Python</span>
                <span>Flask</span>
                <span>LLaMA</span>
                <span>API Integration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p>kumaran18112004@gmail.com</p>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <h4>Phone</h4>
                  <p>+91 6380307296</p>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Location</h4>
                  <p>Kanchipuram, willing to relocate</p>
                </div>
              </div>
            </div>
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Kumaran. All rights reserved.</p>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;