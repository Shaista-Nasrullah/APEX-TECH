import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './GISHub.css';

function GISHub() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeProject, setActiveProject] = useState(0);
  const [activeGalleryItem] = useState(0);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  // Set hero background image from public folder
  useEffect(() => {
    document.documentElement.style.setProperty('--home-bg', "url('/gis%20hub%20banne.jpg')");
    document.documentElement.style.setProperty('--page-bg', "url('/gis%20hub%20banne.jpg')");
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

  const gisProjects = [
    { id: 'geo-analytics', name: 'GEO ANALYTICS', description: 'Advanced spatial data analysis and visualization', image: '/GEO ANALYTICS.jpg' },
    { id: 'mapping-suite', name: 'MAPPING SUITE', description: 'Professional mapping and cartography tools', image: '/MAPPING SUITE.jpg' },
    { id: 'satellite-tracking', name: 'SATELLITE TRACKING', description: 'Real-time satellite monitoring and tracking', image: '/SATELLITE TRACKING.jpg' },
    { id: 'gis-platform', name: 'GIS PLATFORM', description: 'Comprehensive geographic information system', image: '/GIS PLATFORM.jpg' }
  ];

  const galleryItems = [
    { id: 1, name: 'GIS Hub Banner', image: '/banner jis hub.jpg' },
    { id: 2, name: 'Mapping Technology', image: '/robot.png' },
    { id: 3, name: 'Satellite Systems', image: '/robot.png' },
    { id: 4, name: 'Geographic Analysis', image: '/robot.png' },
    { id: 5, name: 'Spatial Intelligence', image: '/robot.png' }
  ];

  return (
    <div className="gis-hub">
      {/* Simple GIS Navigation */}
      <nav className="gis-simple-nav">
        <div className="gis-nav-container">
          <div className="gis-logo">
            <a href="#home" className="gis-logo-link">
              <img src="/gishub.png" alt="GIS Hub" className="gis-logo-img" />
              <span className="gis-logo-text">{activeTab === 'gallery' ? 'GIS GALLERY' : 'GIS HUB'}</span>
            </a>
          </div>
          
              <ul className="gis-nav-list">
                {navigationItems.map(item => (
                  <li key={item.id} className="gis-nav-item">
                    <a
                      href={`#${item.id}`}
                      className={`gis-nav-link ${activeTab === item.id ? 'active' : ''}`}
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
      <div className="gis-navigation-arrows">
        <button 
          className="gis-nav-arrow gis-nav-arrow-left"
          onClick={goToPrevious}
          aria-label="Previous section"
        >
          <span className="gis-arrow-icon">←</span>
          <span className="gis-arrow-label">
            {navigationItems[getCurrentIndex() > 0 ? getCurrentIndex() - 1 : navigationItems.length - 1].label}
          </span>
        </button>
        
        <div className="gis-nav-indicator">
          <span className="gis-current-section">{navigationItems[getCurrentIndex()].label}</span>
          <div className="gis-nav-dots">
            {navigationItems.map((item, index) => (
              <button
                key={item.id}
                className={`gis-nav-dot ${index === getCurrentIndex() ? 'active' : ''}`}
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
          className="gis-nav-arrow gis-nav-arrow-right"
          onClick={goToNext}
          aria-label="Next section"
        >
          <span className="gis-arrow-label">
            {navigationItems[getCurrentIndex() < navigationItems.length - 1 ? getCurrentIndex() + 1 : 0].label}
          </span>
          <span className="gis-arrow-icon">→</span>
        </button>
      </div>

          {/* Hero Section */}
          <section id="home" className="gis-hero">
          <div className="gis-hero-container">
            <div className="gis-hero-content">
              <div className="gis-hero-badge">
                We are the pioneers of
              </div>
              <h1 className="gis-hero-title">
                Futuristic GIS Technology
              </h1>
              <p className="gis-hero-description">
                Innovating the future with smart, spatial intelligence and geographic solutions.
              </p>
              <button
                className="gis-hero-cta"
                onClick={(e) => {
                  e.preventDefault();
                  window.open('/products.html', '_blank', 'noopener,noreferrer');
                }}
                aria-label="Explore GIS Solutions (opens in new tab)"
              >
                Explore GIS Solutions
              </button>
            </div>
            <div className="gis-hero-image"></div>
          </div>
          </section>

          {/* About Section */}
          <section id="about" className="gis-about gis-about-simple">
          <div className="gis-about-container">
            <div className="gis-about-content">
              <h2 className="gis-section-title gis-about-title">About GIS Hub</h2>
              <p className="gis-about-description gis-about-text">
                GIS Hub focuses on advanced geographic information systems and spatial analytics—delivering smart mapping, location intelligence, and geospatial solutions that power real-world decision making.
              </p>
              <a
                href="/gis/learn-more"
                target="_blank"
                rel="noopener noreferrer"
                className="gis-learn-more-btn gis-about-cta"
              >
                Learn More
              </a>
            </div>
            <div className="gis-about-image-wrap" style={{ maxWidth: '520px', marginLeft: 'auto', justifySelf: 'end' }}>
              <img src="/GIS ABOUT (1).png" alt="About GIS Hub" className="gis-about-image" style={{ maxHeight: '340px', width: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </section>



      {/* Products Section */}
      <section id="products" className="gis-projects">
          <div className="gis-projects-container">
            <div className="gis-projects-layout">
              {/* Left Side - Text and Buttons */}
              <div className="gis-projects-left">
                <h2 className="gis-section-title">Explore Our GIS Projects</h2>
                <p className="gis-section-subtitle">
                  From spatial analytics to satellite tracking, we bring geographic intelligence to life.
                </p>
                
                <div className="gis-project-buttons">
                  {gisProjects.map((project, index) => (
                    <button
                      key={project.id}
                      className={`gis-project-btn ${index === activeProject ? 'active' : ''}`}
                      onClick={() => setActiveProject(index)}
                    >
                      {project.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Right Side - Image Carousel (Apex-style) */}
              <div className="gis-projects-right">
                <div className="project-carousel">
                  {gisProjects.map((project, index) => (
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
      <section id="gallery" className="gis-gallery-hero">
        <div className="gis-gallery-hero-container">
          <div className="gis-gallery-hero-left">
            <div className="gis-gallery-hero-stack">
              <img src="/imaage.png" alt="Gallery foreground" className="gis-gallery-hero-photo" />
              <img src="/MY SCREEN SHORT .png" alt="Gallery background" className="gis-gallery-hero-photo" />
            </div>
          </div>
          <div className="gis-gallery-hero-right">
            <h2 className="gis-gallery-hero-title">DISCOVER OUR GIS GALLERY</h2>
            <p className="gis-gallery-hero-sub">Explore our geographic information systems, mapping technologies, and spatial analysis projects.</p>
            <a
              href="/gis/gallery"
              target="_blank"
              rel="noopener noreferrer"
              className="gis-gallery-hero-cta"
            >
              EXPLORE GIS GALLERY
            </a>
          </div>
        </div>
      </section>

      
      {/* Gallery Modal */}
      {isGalleryModalOpen && (
        <div className="gis-gallery-modal" onClick={() => setIsGalleryModalOpen(false)}>
          <div className="gis-gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="gis-gallery-modal-close"
              onClick={() => setIsGalleryModalOpen(false)}
            >
              ×
            </button>
            <div className="gis-gallery-modal-image">
              <img src={galleryItems[activeGalleryItem].image} alt={galleryItems[activeGalleryItem].name} />
            </div>
            <div className="gis-gallery-modal-info">
              <h3 className="gis-gallery-modal-title">{galleryItems[activeGalleryItem].name}</h3>
              <p className="gis-gallery-modal-description">
                Detailed view of {galleryItems[activeGalleryItem].name} showcasing our advanced GIS technology and spatial intelligence.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="gis-contact">
          <div className="gis-contact-container">
            <div className="gis-contact-content">
              <h2 className="gis-section-title">Want to Collaborate on GIS Projects?</h2>
              <p className="gis-contact-description">
                We're always open to new geographic information system projects, spatial analysis research and mapping partnerships.
              </p>
              <button 
                className="gis-contact-cta"
                onClick={() => {
                  window.open('/gis-collaboration.html', '_blank');
                }}
              >
                GIS COLLABRATION
              </button>
            </div>
            <div className="gis-contact-image">
              <img src="/banner jis hub.jpg" alt="GIS Hub Contact" className="gis-contact-banner" />
            </div>
          </div>
        </section>

      {/* Footer */}
      <footer className="gis-footer">
        <div className="gis-footer-container">
          {/* Top: logo + address */}
          <div className="gis-footer-top">
            <div className="gis-footer-brand">
              <img src="/gishub.png" alt="GIS Hub" className="gis-footer-brand-img" />
              <span className="gis-footer-brand-text">GIS HUB</span>
            </div>
            <p className="gis-footer-address"><strong>Bluechip Labs, BUITEMS Takatu Campus, Airport Road, Quetta, Pk.</strong></p>
          </div>

          {/* Quick Links inline */}
          <div className="gis-footer-inline">
            <h4 className="gis-footer-heading">Quick Links</h4>
            <ul className="gis-footer-links-inline">
              {navigationItems.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); setActiveTab(item.id); }}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="gis-footer-divider" />

          {/* Projects inline (match reference look) */}
          <div className="gis-footer-inline">
            <h4 className="gis-footer-heading">Projects</h4>
            <ul className="gis-footer-projects-inline">
              <li><a href="#adr">AdRover</a></li>
              <li><a href="#waiter">Waiter Bot</a></li>
              <li><a href="#smart">Smart Bot</a></li>
              <li><a href="#snake">Snake Bot</a></li>
            </ul>
          </div>

          <div className="gis-footer-divider" />

          {/* Contact grid: 3 columns as in reference */}
          <div className="gis-footer-contact-grid">
            <div className="gis-footer-contact-card">
              <h5 className="gis-footer-contact-title">CEO / Founder</h5>
              <p className="gis-footer-contact-line"><span className="gis-contact-icon" aria-hidden>📞</span> +92 343 8028866</p>
            </div>
            <div className="gis-footer-contact-card">
              <h5 className="gis-footer-contact-title">Business Development Manager</h5>
              <p className="gis-footer-contact-line"><span className="gis-contact-icon" aria-hidden>📞</span> +92 304 8332219</p>
            </div>
            <div className="gis-footer-contact-card">
              <h5 className="gis-footer-contact-title">Email</h5>
              <p className="gis-footer-contact-line"><span className="gis-contact-icon" aria-hidden>✉️</span> info@carlteck.com</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default GISHub;

