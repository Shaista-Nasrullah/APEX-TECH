import React, { useState } from 'react';
import './CyberHub.css';
import './LearnMore.css';

function CyberHubLearnMore() {
  const teamData = {
    cyber: {
      members: [
        {
          name: 'Engr. Rehmat Ullah',
          role: 'Lead Cybersecurity Consultant & Founder',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Muhammad Yusae',
          role: 'Network & Infrastructure Security Specialist',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Khafeel Ahmad',
          role: 'Penetration Testing & Red Team Engineer',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Aman Baloch',
          role: 'Cyber Risk & Compliance Analyst',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Bilal Khan',
          role: 'Digital Forensics & Incident Response Expert',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Sara Jameel',
          role: 'Cloud Security & Data Protection Engineer',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        }
      ]
    },
    software: {
      members: [
        {
          name: 'ABDUL REHMAN',
          role: 'Software Engineer',
          image: '/rehman.jpg',
          linkedin: 'https://www.linkedin.com/in/abdul-rehman-7a8a15346/'
        },
        {
          name: 'Ali Hassan',
          role: 'Frontend Developer',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'Sara Ahmed',
          role: 'Full‑Stack Developer',
          image: '/cyberhub.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'QA Specialist',
          role: 'Quality Assurance',
          image: '/logo512.png',
          linkedin: 'https://www.linkedin.com/'
        }
      ]
    },
    research: {
      members: [
        {
          name: 'Ayesha Leader',
          role: 'Research ASSISTANT',
          image: '/Ayesha.jpg',
          linkedin: 'https://www.lihttps://www.linkedin.com/in/bibi-ayesha-7a57b4197/nkedin.com/'
        },
        {
          name: 'ABIHA ',
          role: 'RESEARCH INTERN',
          image: '/ahmed shah.jpg',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'HAINA BATOOL',
          role: 'RESEARCH INTERN',
          image: '/Apex ABOUT.png',
          linkedin: 'https://www.linkedin.com/'
        },
        {
          name: 'LAIBA IMRAN',
          role: 'RESEARCH INTERN',
          image: '/cyber hub pic.png',
          linkedin: 'https://www.linkedin.com/in/laiba-imran-b7a2162a2/'
        },
        {
          name: 'FOZIYA HASSAN',
          role: 'RESEARCH INTERN',
          image: '/cyberhub.png',
          linkedin: 'https://www.linkedin.com/in/foziya-hassan-70972b302/'
        }
      ]
    }
  };
  
  const [activeTeam, setActiveTeam] = useState('cyber');
  const [activeMemberIndex, setActiveMemberIndex] = useState(0);

  // Navigation functions
  const goToPreviousMember = () => {
    const currentTeamMembers = teamData[activeTeam].members;
    setActiveMemberIndex(prev => 
      prev > 0 ? prev - 1 : currentTeamMembers.length - 1
    );
  };

  const goToNextMember = () => {
    const currentTeamMembers = teamData[activeTeam].members;
    setActiveMemberIndex(prev => 
      prev < currentTeamMembers.length - 1 ? prev + 1 : 0
    );
  };

  const handleTeamChange = (teamId) => {
    setActiveTeam(teamId);
    setActiveMemberIndex(0); // Reset to first member when switching teams
  };

  const currentMember = teamData[activeTeam].members[activeMemberIndex];
  const currentTeamMembers = teamData[activeTeam].members;

  return (
    <div className="cyber-hub">
      {/* Minimal Dark Header */}
      <header className="cyber-simple-nav">
        <div className="cyber-nav-container">
          <div className="cyber-logo">
            <a className="cyber-logo-link" href="/cyber" target="_self">
              <img className="cyber-logo-img" src="/cyberhub.png" alt="Cyber Hub" />
              <span className="cyber-logo-text">CYBER HUB</span>
            </a>
          </div>
          <ul className="cyber-nav-list">
            <li className="cyber-nav-item"><a className="cyber-nav-link" href="/cyber" target="_self">Home</a></li>
            <li className="cyber-nav-item"><a className="cyber-nav-link" href="#gallery">Gallery</a></li>
          </ul>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div style={{ height: '72px' }} />

      {/* About Us Standalone (matches reference) */}
      <main className="cyber-about-standalone">
        <div className="cyber-about-standalone-container">
          <h1 className="cyber-about-title-center">About Us</h1>
          <hr className="cyber-about-divider" />

          <div className="cyber-about-two-col">
            <div className="cyber-about-left">
              <h2 className="cyber-overview-title">Overview</h2>
              <p className="cyber-overview-text">
                At CARL TECK (Control Automotive & Robotics Laboratory), we design intelligent robots that solve
                real‑world problems. Our focus is on creating smart, AI‑powered machines that make life easier,
                businesses more efficient, and technology more human.
              </p>
              <button className="cyber-contact-now-btn" onClick={() => window.open('/cyber#contact', '_self')}>Contact Now</button>
            </div>

            <div className="cyber-about-right">
              <div className="cyber-video-frame">
                <div className="cyber-video-badge">Showreel</div>
                <video
                  className="cyber-video"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/banner cyber hub.jpg"
                >
                  <source src="/Asia Map   Russia   China   India After Effects Particles.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <section className="cyber-mission-vision">
            <h2 className="cyber-mv-title">Mission & Vision</h2>
            <div className="cyber-mv-grid">
              <article className="cyber-mv-card">
                <div className="cyber-mv-badge cyber-mv-badge-left" aria-hidden>🎯</div>
                <h3 className="cyber-mv-card-title">Mission</h3>
                <p className="cyber-mv-text">
                  To develop smart, practical, and scalable AI‑robotics solutions that improve the way people live and work.
                </p>
              </article>
              <article className="cyber-mv-card">
                <div className="cyber-mv-badge cyber-mv-badge-right" aria-hidden>👁️</div>
                <h3 className="cyber-mv-card-title">Vision</h3>
                <p className="cyber-mv-text">
                  To lead innovation in AI and robotics—building systems that adapt, interact, and make a lasting impact across industries and communities.
                </p>
              </article>
            </div>
          </section>

          {/* Founder Section */}
          <section className="cyber-founder">
            <div className="cyber-founder-grid">
              <div className="cyber-founder-image-wrap">
                <img src="/shafi ullah.jpg" alt="Dr. Shafi Ullah" className="cyber-founder-image" />
              </div>
              <div className="cyber-founder-content">
                <div className="cyber-founder-kicker">OUR FOUNDER & CEO</div>
                <h2 className="cyber-founder-name">Dr. Shafi Ullah</h2>
                <p className="cyber-founder-text">
                  I am reaching out to express my availability to offer Research and Development (R&D) services in the fields of Cybersecurity, Internet of Things (IoT), Cyber Information Systems (CIS), and Enterprise Resource Planning (ERP) systems. With a solid background and hands-on experience in these domains, I am well-prepared to deliver comprehensive IT solutions, including cybersecurity applications in healthcare, network technologies, and cyber-health innovations. My focus is on providing high-quality, reliable, and tailored solutions that align with the specific objectives and challenges of each project.
                </p>
              </div>
            </div>
          </section>

          {/* Our Team */}
          <section className="cyber-team">
            <div className="cyber-team-header">
              <h2 className="cyber-team-title">Our Team</h2>
              <p className="cyber-team-sub">A group of passionate engineers, developers, and researchers working together to build the future of robotics.</p>
            </div>
            <div className="cyber-team-grid">
              <div className="cyber-team-accordion">
                <button className={`cyber-acc-item ${activeTeam==='cyber'?'active':''}`} onClick={() => handleTeamChange('cyber')}>
                  <span className="cyber-acc-icon">◈</span>
                  Cyber Team
                </button>
                <button className={`cyber-acc-item ${activeTeam==='software'?'active':''}`} onClick={() => handleTeamChange('software')}>
                  <span className="cyber-acc-icon">›</span>
                  Software Team
                </button>
                <button className={`cyber-acc-item ${activeTeam==='research'?'active':''}`} onClick={() => handleTeamChange('research')}>
                  <span className="cyber-acc-icon">⚙</span>
                  Research Team
                </button>
              </div>
              <div className="cyber-team-profile">
                <div className="cyber-profile-nav">
                  <button className="cyber-nav-arrow" aria-label="Previous" onClick={goToPreviousMember}>▴</button>
                  {currentTeamMembers.map((_, index) => (
                    <span 
                      key={index}
                      className={`cyber-nav-dot ${index === activeMemberIndex ? 'active' : ''}`} 
                    />
                  ))}
                  <button className="cyber-nav-arrow" aria-label="Next" onClick={goToNextMember}>▾</button>
                </div>
                <div className="cyber-profile-card">
                  <span className="cyber-role-badge">{currentMember.role}</span>
                  <div className="cyber-profile-image-wrap">
                    <img src={currentMember.image} alt={currentMember.name} className="cyber-profile-image" />
                    <div className="cyber-profile-fade" />
                  </div>
                  <div className="cyber-profile-footer">
                    <div className="cyber-profile-name">{currentMember.name}</div>
                    <a className="cyber-profile-linkedin" href={currentMember.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                      in
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section - stacked photos left, content right */}
          <section className="lm-gallery">
            <div className="lm-gallery-container">
              <div className="lm-gallery-left">
                <div className="lm-stack">
                  <img src="/MY SCREEN SHORT .png" alt="Gallery main" className="lm-photo" />
                  <img src="/banner cyber hub.jpg" alt="Gallery alt 1" className="lm-photo" />
                  <img src="/cyberhub.png" alt="Gallery alt 2" className="lm-photo" />
                </div>
              </div>
              <div className="lm-gallery-right">
                <h2 className="lm-gallery-title">Discover Our Gallery</h2>
                <p className="lm-gallery-sub">Explore moments from our events, robot deployments, and team efforts.</p>
                <button className="lm-gallery-cta">Explore Gallery</button>
              </div>
            </div>
          </section>

          {/* Collaboration Section */}
          <section className="lm-collaborate">
            <div className="lm-collaborate-container">
              <div className="lm-collaborate-left">
                <div className="lm-display">
                  <div className="lm-screen">
                    <img src="/robot.png" alt="Robot illustration" className="lm-robot-img" />
                  </div>
                  <div className="lm-base"></div>
                </div>
              </div>
              <div className="lm-collaborate-right">
                <h2 className="lm-collaborate-title">Want to Collaborate or Learn More?</h2>
                <p className="lm-collaborate-sub">We're always open to new ideas, research and partnerships.</p>
                <a href="/cyber#contact" className="lm-collaborate-cta">Contact Us</a>
              </div>
            </div>
          </section>

          {/* Interns Section */}
          <section className="lm-interns">
            <div className="lm-interns-container">
              <h2 className="lm-interns-title">Our Interns</h2>
              <p className="lm-interns-sub">Talented interns contributing to research, development, and field operations.</p>
              <div className="lm-interns-grid">
                <div className="lm-intern-card">
                  <h4 className="lm-intern-name">Aisha Khan</h4>
                  <p className="lm-intern-role">AI Research Intern</p>
                </div>
                <div className="lm-intern-card">
                  <h4 className="lm-intern-name">Bilal Ahmed</h4>
                  <p className="lm-intern-role">Robotics Intern</p>
                </div>
                <div className="lm-intern-card">
                  <h4 className="lm-intern-name">Sana Malik</h4>
                  <p className="lm-intern-role">Software Intern</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Enhanced Footer */}
      <footer className="learn-more-footer">
        <div className="footer-container">
          <div className="footer-main">
            {/* Company Info Section */}
            <div className="footer-brand">
              <div className="footer-logo">
                <img src="/apex tech.png" alt="APEX TECH" className="footer-logo-img" />
                <div className="footer-logo-text">
                  <span className="footer-brand-name">APEX TECH</span>
                  <span className="footer-brand-tagline">Advanced Platform for Excellence</span>
                </div>
              </div>
              <p className="footer-description">
                Pioneering the future with cutting-edge technology solutions across robotics, GIS, cybersecurity, and IoT domains.
              </p>
              <div className="footer-address">
                <div className="address-icon">📍</div>
                <span>Bluechip Labs, BUITEMS Takatu Campus, Airport Road, Quetta, Pakistan</span>
              </div>
            </div>

            {/* Quick Links Section */}
            <div className="footer-section">
              <h4 className="footer-section-title">Quick Links</h4>
              <ul className="footer-links">
                <li className="footer-link-item">
                  <a href="/" className="footer-link">Home</a>
                </li>
                <li className="footer-link-item">
                  <a href="/gis" className="footer-link">GIS Hub</a>
                </li>
                <li className="footer-link-item">
                  <a href="/cyber" className="footer-link">Cyber Hub</a>
                </li>
                <li className="footer-link-item">
                  <a href="/iot" className="footer-link">IoT Hub</a>
                </li>
                <li className="footer-link-item">
                  <a href="#gallery" className="footer-link">Gallery</a>
                </li>
                <li className="footer-link-item">
                  <a href="/cyber#contact" className="footer-link">Contact</a>
                </li>
              </ul>
            </div>

            {/* Services Section */}
            <div className="footer-section">
              <h4 className="footer-section-title">Our Services</h4>
              <ul className="footer-links">
                <li className="footer-link-item">
                  <a href="/cyber#products" className="footer-link">Robotics Solutions</a>
                </li>
                <li className="footer-link-item">
                  <a href="/cyber#products" className="footer-link">Cyber Technology</a>
                </li>
                <li className="footer-link-item">
                  <a href="/cyber#products" className="footer-link">Cybersecurity</a>
                </li>
                <li className="footer-link-item">
                  <a href="/cyber#products" className="footer-link">IoT Development</a>
                </li>
                <li className="footer-link-item">
                  <a href="/cyber#products" className="footer-link">Consulting</a>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="footer-section">
              <h4 className="footer-section-title">Get In Touch</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <div className="contact-icon">👨‍💼</div>
                  <div className="contact-info">
                    <span className="contact-role">CEO / Founder</span>
                    <a href="tel:+923438028866" className="contact-detail">+92 343 8028866</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">💼</div>
                  <div className="contact-info">
                    <span className="contact-role">Business Development</span>
                    <a href="tel:+923048332219" className="contact-detail">+92 304 8332219</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div className="contact-info">
                    <span className="contact-role">General Inquiries</span>
                    <a href="mailto:info@apextech.com" className="contact-detail">info@apextech.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🗺️</div>
                  <div className="contact-info">
                    <span className="contact-role">Cyber Solutions</span>
                    <a href="mailto:cyber@apextech.com" className="contact-detail">cyber@apextech.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Bottom Bar */}
          <div className="footer-bottom">
            <div className="footer-social">
              <h5 className="social-title">Follow Us</h5>
              <div className="social-links">
                <a 
                  href="https://linkedin.com/company/apextech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link linkedin"
                  aria-label="LinkedIn"
                >
                  <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a 
                  href="https://wa.me/923438028866" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link whatsapp"
                  aria-label="WhatsApp"
                >
                  <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </a>
                <a 
                  href="https://github.com/apextech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link github"
                  aria-label="GitHub"
                >
                  <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="footer-copyright">
              <p>&copy; 2024 APEX TECH. All rights reserved.</p>
              <p className="footer-tagline">Innovating Tomorrow, Today</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CyberHubLearnMore;
