import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './CyberHub.css';

function CyberHub() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeProject, setActiveProject] = useState(0);
  const [activeGalleryItem] = useState(0);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  // Set hero background image from public folder
  useEffect(() => {
    document.documentElement.style.setProperty('--home-bg', "url('/cyberhub.png')");
    document.documentElement.style.setProperty('--page-bg', "url('/cyberhub.png')");
  }, []);

  const navigationItems = useMemo(() => ([
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ]), []);


  // Navigation arrow functions
  const getCurrentIndex = useCallback(() => {
    return navigationItems.findIndex(item => item.id === activeTab);
  }, [activeTab, navigationItems]);

      const goToPrevious = useCallback(() => {
        const currentIndex = getCurrentIndex();
        const previousIndex = currentIndex > 0 ? currentIndex - 1 : navigationItems.length - 1;
        const element = document.getElementById(navigationItems[previousIndex].id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setActiveTab(navigationItems[previousIndex].id);
      }, [navigationItems, getCurrentIndex]);

      const goToNext = useCallback(() => {
        const currentIndex = getCurrentIndex();
        const nextIndex = currentIndex < navigationItems.length - 1 ? currentIndex + 1 : 0;
        const element = document.getElementById(navigationItems[nextIndex].id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setActiveTab(navigationItems[nextIndex].id);
      }, [navigationItems, getCurrentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToPrevious, goToNext]);

  // Scroll detection for active tab
  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveTab(navigationItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navigationItems]);

  const cyberProjects = [
    { id: 'df-services', name: 'Digital Forensics Services', description: 'End-to-end forensic investigations and reporting', image: '/digital forensic.jpg' },
    { id: 'core-process', name: 'Core Forensic Process', description: 'Preservation, acquisition, analysis, documentation', image: '/core forensic.jpg' },
    { id: 'computer-forensics', name: 'Computer Forensics', description: 'Workstations, servers, file systems and artifacts', image: '/computer forensic.jpg' },
    { id: 'mobile-forensics', name: 'Smartphone & Mobile Forensics', description: 'iOS/Android evidence extraction and analysis', image: '/smart mobile and computer forensic.jpg' },
    { id: 'network-forensics', name: 'Network Forensics', description: 'PCAP analysis, IDS/IPS logs, lateral movement', image: '/network forensix.jpg' },
    { id: 'cloud-forensics', name: 'Cloud Forensics', description: 'AWS/Azure audit trails, IAM, storage artifacts', image: '/Cloud Forensics.jpg' },
    { id: 'social-forensics', name: 'Social Media Forensics', description: 'Platform metadata, timelines, communications', image: '/social media forensic.jpg' }
  ];

  const galleryItems = [
    { id: 1, name: 'Cyber Hub', image: '/MY SCREEN SHORT .png' },
    { id: 2, name: 'Security Operations', image: '/cyberhub.png' },
    { id: 3, name: 'Threat Intelligence', image: '/Apex ABOUT.png' },
    { id: 4, name: 'Cloud Hardening', image: '/Apex ABOUT.png' },
    { id: 5, name: 'Incident Response', image: '/cyberhub.png' }
  ];

  return (
    <div className="cyber-hub">
      {/* Simple CYBER Navigation */}
      <nav className="cyber-simple-nav">
        <div className="cyber-nav-container">
          <div className="cyber-logo">
            <a href="#home" className="cyber-logo-link">
              <img src="/cyberhub.png" alt="Cyber Hub" className="cyber-logo-img" />
              <span className="cyber-logo-text">{activeTab === 'gallery' ? 'CYBER GALLERY' : 'CYBER HUB'}</span>
            </a>
          </div>
          
              <ul className="cyber-nav-list">
                {navigationItems.map(item => (
                  <li key={item.id} className="cyber-nav-item">
                    <a
                      href={`#${item.id}`}
                      className={`cyber-nav-link ${activeTab === item.id ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(item.id);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                        setActiveTab(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
        </div>
      </nav>

      {/* Navigation Arrows */}
      <div className="cyber-navigation-arrows">
        <button 
          className="cyber-nav-arrow cyber-nav-arrow-left"
          onClick={goToPrevious}
          aria-label="Previous section"
        >
          <span className="cyber-arrow-icon">←</span>
          <span className="cyber-arrow-label">
            {navigationItems[getCurrentIndex() > 0 ? getCurrentIndex() - 1 : navigationItems.length - 1].label}
          </span>
        </button>
        
        <div className="cyber-nav-indicator">
          <span className="cyber-current-section">{navigationItems[getCurrentIndex()].label}</span>
          <div className="cyber-nav-dots">
            {navigationItems.map((item, index) => (
              <button
                key={item.id}
                className={`cyber-nav-dot ${index === getCurrentIndex() ? 'active' : ''}`}
                onClick={() => {
                  const element = document.getElementById(item.id);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                  setActiveTab(item.id);
                }}
                aria-label={`Go to ${item.label}`}
              />
            ))}
          </div>
        </div>
        
        <button 
          className="cyber-nav-arrow cyber-nav-arrow-right"
          onClick={goToNext}
          aria-label="Next section"
        >
          <span className="cyber-arrow-label">
            {navigationItems[getCurrentIndex() < navigationItems.length - 1 ? getCurrentIndex() + 1 : 0].label}
          </span>
          <span className="cyber-arrow-icon">→</span>
        </button>
      </div>

          {/* Hero Section */}
          <section id="home" className="cyber-hero">
          <div className="cyber-hero-container">
            <div className="cyber-hero-content">
              <div className="cyber-hero-badge">
                We are the pioneers of
              </div>
              <h1 className="cyber-hero-title">
                Futuristic Cyber Technology
              </h1>
              <p className="cyber-hero-description">
                Innovating the future with smart cybersecurity, DFIR, and cloud protection.
              </p>
              <a
                href="/gis/sevices.html"
                target="_self"
                rel="noopener noreferrer"
                className="cyber-hero-cta"
                aria-label="Explore Cyber Solutions"
              >
                Explore Cyber Solutions
              </a>
            </div>
            <div className="cyber-hero-image"></div>
          </div>
          </section>

          {/* About Section */}
          <section id="about" className="cyber-about cyber-about-simple">
          <div className="cyber-about-container">
            <div className="cyber-about-content">
              <h2 className="cyber-section-title cyber-about-title">About Cyber Hub</h2>
              <p className="cyber-about-description">
                Cyber Hub focuses on offensive and defensive security—delivering pentesting, DFIR, network hardening, and cloud security that protect real-world systems.
              </p>
              <a
                href="/cyber/learn-more"
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-learn-more-btn cyber-about-cta"
              >
                Learn More
              </a>
            </div>
            <div className="cyber-about-image-wrap" style={{ maxWidth: '520px', marginLeft: 'auto', justifySelf: 'end' }}>
              <img src="/Apex ABOUT.png" alt="About Cyber Hub" className="cyber-about-image" style={{ maxHeight: '340px', width: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </section>



      {/* Products Section */}
      <section id="products" className="cyber-projects">
          <div className="cyber-projects-container">
            <div className="cyber-projects-layout">
              {/* Left Side - Text and Buttons */}
              <div className="cyber-projects-left">
                <h2 className="cyber-section-title">Explore Our Cyber Services</h2>
                <p className="cyber-section-subtitle">
                  From pentesting to incident response, we secure your infrastructure end-to-end.
                </p>
                
                <div className="cyber-project-buttons">
                  {cyberProjects.map((project, index) => (
                    <button
                      key={project.id}
                      className={`cyber-project-btn ${index === activeProject ? 'active' : ''}`}
                      onClick={() => setActiveProject(index)}
                    >
                      {project.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Right Side - Image Carousel (Apex-style) */}
              <div className="cyber-projects-right">
                <div className="project-carousel">
                  {cyberProjects.map((project, index) => (
                    <div
                      key={project.id}
                      className={`carousel-item ${index === activeProject ? 'active' : ''}`}
                      data-title={project.name}
                      onClick={() => setActiveProject(index)}
                    >
                      <img src={project.image} alt={project.name} />
                      <div className="carousel-overlay">
                        <span className="carousel-title">{project.name}</span>
                        <div className="carousel-nav">
                          <span className="nav-icon">↗</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* Gallery Section */}
      <section id="gallery" className="cyber-gallery-hero">
        <div className="cyber-gallery-hero-container">
          <div className="cyber-gallery-hero-left">
            <div className="cyber-gallery-hero-stack">
              <img src="/MY SCREEN SHORT .png" alt="Gallery foreground" className="cyber-gallery-hero-photo" />
              <img src="/cyberhub.png" alt="Gallery background" className="cyber-gallery-hero-photo" />
            </div>
          </div>
          <div className="cyber-gallery-hero-right">
            <h2 className="cyber-gallery-hero-title">DISCOVER OUR CYBER GALLERY</h2>
            <p className="cyber-gallery-hero-sub">Explore our security operations, red-team assessments, and response activities.</p>
            <a
              href="/cyber/gallery"
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-gallery-hero-cta"
            >
              EXPLORE CYBER GALLERY
            </a>
          </div>
        </div>
      </section>

      
      {/* Gallery Modal */}
      {isGalleryModalOpen && (
        <div className="cyber-gallery-modal" onClick={() => setIsGalleryModalOpen(false)}>
          <div className="cyber-gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="cyber-gallery-modal-close"
              onClick={() => setIsGalleryModalOpen(false)}
            >
              ×
            </button>
            <div className="cyber-gallery-modal-image">
              <img src={galleryItems[activeGalleryItem].image} alt={galleryItems[activeGalleryItem].name} />
            </div>
            <div className="cyber-gallery-modal-info">
              <h3 className="cyber-gallery-modal-title">{galleryItems[activeGalleryItem].name}</h3>
              <p className="cyber-gallery-modal-description">
                Detailed view of {galleryItems[activeGalleryItem].name} showcasing our advanced cyber capabilities and security operations.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="cyber-contact">
          <div className="cyber-contact-container">
            <div className="cyber-contact-content">
              <h2 className="cyber-section-title">Want to Collaborate on Cyber Projects?</h2>
              <p className="cyber-contact-description">
                We're always open to new cybersecurity projects, security research and strategic partnerships.
              </p>
              <button 
                className="cyber-contact-cta"
                onClick={() => {
                  window.open('/cyber#contact', '_self');
                }}
              >
                CYBER COLLABORATION
              </button>
            </div>
            <div className="cyber-contact-image">
              <img src="/MY SCREEN SHORT .png" alt="Cyber Hub Contact" className="cyber-contact-banner" />
            </div>
          </div>
        </section>

      {/* Footer */}
      <footer className="cyber-footer">
        <div className="cyber-footer-container">
          {/* Top: logo + address */}
          <div className="cyber-footer-top">
            <div className="cyber-footer-brand">
              <img src="/cyberhub.png" alt="Cyber Hub" className="cyber-footer-brand-img" />
              <span className="cyber-footer-brand-text">CYBER HUB</span>
            </div>
            <p className="cyber-footer-address"><strong>Bluechip Labs, BUITEMS Takatu Campus, Airport Road, Quetta, Pk.</strong></p>
          </div>

          {/* Quick Links inline */}
          <div className="cyber-footer-inline">
            <h4 className="cyber-footer-heading">Quick Links</h4>
            <ul className="cyber-footer-links-inline">
              {navigationItems.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); setActiveTab(item.id); }}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="cyber-footer-divider" />

          {/* Services inline */}
          <div className="cyber-footer-inline">
            <h4 className="cyber-footer-heading">Services</h4>
            <ul className="cyber-footer-projects-inline">
              <li><a href="#products">Pentesting</a></li>
              <li><a href="#products">DFIR</a></li>
              <li><a href="#products">Cloud Security</a></li>
              <li><a href="#products">Network Hardening</a></li>
            </ul>
          </div>

          <div className="cyber-footer-divider" />

          {/* Contact grid: 3 columns */}
          <div className="cyber-footer-contact-grid">
            <div className="cyber-footer-contact-card">
              <h5 className="cyber-footer-contact-title">CEO / Founder</h5>
              <p className="cyber-footer-contact-line"><span className="cyber-contact-icon" aria-hidden>📞</span> +92 343 8028866</p>
            </div>
            <div className="cyber-footer-contact-card">
              <h5 className="cyber-footer-contact-title">Business Development Manager</h5>
              <p className="cyber-footer-contact-line"><span className="cyber-contact-icon" aria-hidden>📞</span> +92 304 8332219</p>
            </div>
            <div className="cyber-footer-contact-card">
              <h5 className="cyber-footer-contact-title">Email</h5>
              <p className="cyber-footer-contact-line"><span className="cyber-contact-icon" aria-hidden>✉️</span> info@carlteck.com</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CyberHub;

