import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import LearnMore from './LearnMore';
import './App.css';

function ApexTech() {
  // State for APEX Tech only
  const [apexState, setApexState] = useState({
    activeTab: 'home', // 'home', 'about', 'products', 'gallery', 'contact'
    activeProject: 0,
    activeGalleryItem: 0,
    isGalleryModalOpen: false,
    showLearnMore: false
  });

  // Enhanced header state
  const [headerState, setHeaderState] = useState({
    isScrolled: false,
    isMobileMenuOpen: false,
    isSearchOpen: false,
    searchQuery: '',
    isDarkTheme: true,
    showNotification: false,
    notificationMessage: ''
  });

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setHeaderState(prev => ({ ...prev, isScrolled: scrolled }));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Search suggestions (mock data) - kept for future use
  // const searchSuggestions = [
  //   'AD ROVER', 'SMART BOT', 'WAITER BOT', 'SNAKEBOT',
  //   'About APEX', 'Contact Us', 'Gallery', 'Products'
  // ];

  // const filteredSuggestions = searchSuggestions.filter(item =>
  //   item.toLowerCase().includes(headerState.searchQuery.toLowerCase())
  // );


  // Internal navigation for each hub
  const hubNavigationItems = useMemo(() => ([
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ]), []);

  // Navigation arrow functions for APEX Tech
  const getCurrentIndex = useCallback(() => {
    return hubNavigationItems.findIndex(item => item.id === apexState.activeTab);
  }, [apexState.activeTab, hubNavigationItems]);

  const goToPrevious = useCallback(() => {
    const currentIndex = getCurrentIndex();
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : hubNavigationItems.length - 1;
    setApexState(prev => ({ ...prev, activeTab: hubNavigationItems[previousIndex].id }));
  }, [getCurrentIndex, hubNavigationItems]);

  const goToNext = useCallback(() => {
    const currentIndex = getCurrentIndex();
    const nextIndex = currentIndex < hubNavigationItems.length - 1 ? currentIndex + 1 : 0;
    setApexState(prev => ({ ...prev, activeTab: hubNavigationItems[nextIndex].id }));
  }, [getCurrentIndex, hubNavigationItems]);

  // Helper functions for APEX state only
  const updateApexState = (updates) => {
    setApexState(prev => ({ ...prev, ...updates }));
  };

  const updateHeaderState = (updates) => {
    setHeaderState(prev => ({ ...prev, ...updates }));
  };

  const currentState = apexState;

  // Enhanced header functions
  const toggleMobileMenu = () => {
    updateHeaderState({ isMobileMenuOpen: !headerState.isMobileMenuOpen });
  };

  // const toggleSearch = () => {
  //   updateHeaderState({ 
  //     isSearchOpen: !headerState.isSearchOpen,
  //     searchQuery: headerState.isSearchOpen ? '' : headerState.searchQuery
  //   });
  // };

  const toggleTheme = () => {
    const newTheme = !headerState.isDarkTheme;
    updateHeaderState({ isDarkTheme: newTheme });
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  // Set initial theme and background on component mount
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', headerState.isDarkTheme ? 'dark' : 'light');
    // Set background image using CSS custom property
    document.documentElement.style.setProperty('--bg-image', 'url("/gishub.png")');
  }, [headerState.isDarkTheme]);

  // Keyboard navigation for APEX Tech
  React.useEffect(() => {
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

  // const handleSearch = (query) => {
  //   updateHeaderState({ searchQuery: query });
  // };

  // const showNotification = (message) => {
  //   updateHeaderState({ 
  //     showNotification: true, 
  //     notificationMessage: message 
  //   });
  //   setTimeout(() => {
  //     updateHeaderState({ showNotification: false, notificationMessage: '' });
  //   }, 3000);
  // };

  // Function to handle tab switching (simplified for APEX only) - kept for future use
  // const handleTabSwitch = () => {
  //   // Reset the active states when switching to home
  //   updateApexState({ 
  //     activeTab: 'home',
  //     activeProject: 0, 
  //     activeGalleryItem: 0, 
  //     isGalleryModalOpen: false 
  //   });
  // };

  const galleryItems = [
    { id: 1, name: 'APEX Tech Banner', image: '/banner jis hub.jpg' },
    { id: 2, name: 'AD ROVER', image: '/robot.png' },
    { id: 3, name: 'SMART BOT', image: '/robot.png' },
    { id: 4, name: 'WAITER BOT', image: '/banner jis hub.jpg' },
    { id: 5, name: 'Cybersecurity', image: '/robot.png' },
    { id: 6, name: 'Foreign Scholarship consultation for Academic Growth', image: '/robot.png' },
    { id: 7, name: 'A Hub for Geographic Information System ', image: '/robot.png' },
    { id: 8, name: 'Foreign Employment Consultancy', image: '/robot.png' }
  ];

  // APEX Tech original content
  const apexProjects = [
    { id: 'AD ROVER', name: 'AD ROVER', description: '', image: '/robot.png' },
    { id: 'SMART BOT', name: 'SMART BOT', description: '', image: '/robot.png' },
    { id: 'WAITER BOT', name: 'WAITER BOT', description: '', image: '/banner jis hub.jpg' },
    { id: 'Cybersecurity', name: 'CYBERSECURITY', description: '', image: '/gishub.png' }
  ];

  // GIS Hub projects
  const gisProjects = [
    { id: 'geo-analytics', name: 'Foreign Scholarship consultation for Academic Growth', description: 'Advanced spatial data analysis and visualization', image: '/banner jis hub.jpg' },
    { id: 'mapping-suite', name: 'A Hub for Geographic Information System ', description: 'Professional mapping and cartography tools', image: '/banner jis hub.jpg' },
    { id: 'satellite-tracking', name: 'Foreign Employment Consultancy', description: 'Real-time satellite monitoring and tracking', image: '/banner jis hub.jpg' },
    { id: 'gis-platform', name: 'Youth Development through B-TEVTA & NavvTech and additional training courses', description: 'Comprehensive geographic information system', image: '/banner jis hub.jpg' }
  ];

  // Combined projects for display
  const allProjects = [...apexProjects, ...gisProjects];

  // If Learn More is shown, render the component
  if (apexState.showLearnMore) {
    return (
      <div className="app">
        <LearnMore />
        <button 
          className="back-to-main-btn"
          onClick={() => updateApexState({ showLearnMore: false })}
          style={{
            position: 'fixed',
            top: '30px',
            right: '30px',
            padding: '12px 24px',
            background: '#00d4ff',
            color: '#0a0a0a',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '700',
            cursor: 'pointer',
            zIndex: 1000,
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          Back to Main
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Enhanced Header */}
      <header className={`header ${headerState.isScrolled ? 'header-scrolled' : ''}`}>
        {/* Notification Bar */}
        {headerState.showNotification && (
          <div className="notification-bar">
            <div className="notification-content">
              <span className="notification-message">{headerState.notificationMessage}</span>
              <button 
                className="notification-close"
                onClick={() => updateHeaderState({ showNotification: false })}
              >
                ×
              </button>
            </div>
          </div>
        )}

        <div className="header-container">
          {/* Logo Section */}
          <div className="logo">
            <img src="/apex tech.png" alt="APEX TECH" className="logo-img" />
            <div className="logo-content">
            <span className="logo-text">APEX TECH</span>
              <span className="logo-subtitle">Advanced Platform for Excellence</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="nav desktop-nav">
            <ul className="nav-list">
              {/* Standard navigation for APEX Tech */}
              {hubNavigationItems.map(item => (
                <li key={item.id} className="nav-item">
                  <a 
                    href={`#${item.id}`}
                    className={`nav-link ${apexState.activeTab === item.id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      updateApexState({ activeTab: item.id });
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            {/* Theme Toggle */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {headerState.isDarkTheme ? '☀️' : '🌙'}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className={`mobile-menu-toggle ${headerState.isMobileMenuOpen ? 'active' : ''}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${headerState.isMobileMenuOpen ? 'mobile-nav-open' : ''}`}>
          <div className="mobile-nav-content">

            {/* Mobile Navigation Items */}
            <ul className="mobile-nav-list">
              {hubNavigationItems.map(item => (
                <li key={item.id} className="mobile-nav-item">
                  <a
                    href={`#${item.id}`}
                    className={`mobile-nav-link ${apexState.activeTab === item.id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      updateApexState({ activeTab: item.id });
                      toggleMobileMenu();
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        {headerState.isMobileMenuOpen && (
          <div 
            className="mobile-menu-overlay"
            onClick={toggleMobileMenu}
          ></div>
        )}
      </header>

      {/* Navigation Arrows */}
      <div className="apex-navigation-arrows">
        <button 
          className="apex-nav-arrow apex-nav-arrow-left"
          onClick={goToPrevious}
          aria-label="Previous section"
        >
          <span className="apex-arrow-icon">←</span>
          <span className="apex-arrow-label">
            {hubNavigationItems[getCurrentIndex() > 0 ? getCurrentIndex() - 1 : hubNavigationItems.length - 1].label}
          </span>
        </button>
        
        <div className="apex-nav-indicator">
          <span className="apex-current-section">{hubNavigationItems[getCurrentIndex()].label}</span>
          <div className="apex-nav-dots">
            {hubNavigationItems.map((item, index) => (
              <button
                key={item.id}
                className={`apex-nav-dot ${index === getCurrentIndex() ? 'active' : ''}`}
                onClick={() => updateApexState({ activeTab: item.id })}
                aria-label={`Go to ${item.label}`}
              />
            ))}
          </div>
        </div>
        
        <button 
          className="apex-nav-arrow apex-nav-arrow-right"
          onClick={goToNext}
          aria-label="Next section"
        >
          <span className="apex-arrow-label">
            {hubNavigationItems[getCurrentIndex() < hubNavigationItems.length - 1 ? getCurrentIndex() + 1 : 0].label}
          </span>
          <span className="apex-arrow-icon">→</span>
        </button>
      </div>

      {/* Hero Section */}
      {currentState.activeTab === 'home' && (
        <>
        <section id="home" className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <div className="hero-badge">
                We are the pioneers of
              </div>
              <h1 className="hero-title">
                  Advanced Technology Solutions
              </h1>
              <p className="hero-description">
                  Innovating across multiple domains with cutting-edge technology, from robotics to GIS and cybersecurity.
                </p>
                <div className="hero-buttons">
                  <button className="hero-cta primary" onClick={() => updateApexState({ activeTab: 'products' })}>
                    Explore Our Hubs
                  </button>
                  <Link to="/gis" className="hero-cta secondary">
                    GIS Solutions
                  </Link>
                  <Link to="/cyber" className="hero-cta secondary">
                    Cyber Hub
                  </Link>
                  <button className="hero-cta tertiary" onClick={() => updateApexState({ activeTab: 'products' })}>
                    IoT Hub
                  </button>
                  <button className="hero-cta tertiary" onClick={() => updateApexState({ activeTab: 'contact' })}>
                    Get Started
              </button>
                </div>
            </div>
            <div className="hero-image">
              <img src="/APEX TECH MAIN.png" alt="APEX Tech Main Hub" className="hero-banner" />
            </div>
          </div>
          </section>
        </>
      )}

      {/* About Section */}
      {currentState.activeTab === 'about' && (
        <section id="about" className="about">
          <div className="about-container">
            <div className="about-content">
              <h2 className="section-title">
                About APEXTECH
              </h2>
              <p className="about-description">
                APEXTECH, a technology consortium based in Quetta, unites seven specialized startups to deliver integrated
                solutions in full-stack software, SaaS, cybersecurity, GIS, IoT, embedded systems, employment consultancy,
                and trading platforms. It focuses on delivering high-quality IT projects, offering accredited tech diplomas
                to empower youth, and serving as a hub for IT exports and innovation.
              </p>
              <button 
                className="learn-more-btn"
                onClick={() => {
                  updateApexState({ showLearnMore: true });
                }}
              >
                Learn More
              </button>
            </div>
            <div className="about-video">
              <iframe 
                className="about-video-player"
                src="https://www.youtube.com/embed/8jIs8jDpRXA?autoplay=1&mute=1&loop=1&playlist=8jIs8jDpRXA&controls=1&modestbranding=1&rel=0"
                title="GIS Mapping Demonstration - Pakistan"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {currentState.activeTab === 'products' && (
        <section id="products" className="projects">
          <div className="projects-container">
            <div className="projects-layout">
              {/* Left Side - Text and Buttons */}
              <div className="projects-left">
                <h2 className="section-title">Explore Our Projects</h2>
                <p className="section-subtitle">
                  From smart rovers to modular bots, we bring cutting-edge ideas to life.
                </p>
                
                <div className="project-buttons">
                  {apexProjects.map((project, index) => (
                    <button
                      key={project.id}
                      className={`project-btn ${index === currentState.activeProject ? 'active' : ''}`}
                      onClick={() => {
                        if (project.id === 'Cybersecurity') {
                          window.location.href = '/cyber';
                        } else {
                          updateApexState({ activeProject: index });
                        }
                      }}
                    >
                      {project.id === 'Cybersecurity' ? 'CYBERSECURITY' : project.id}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Right Side - Image Carousel */}
              <div className="projects-right">
                <div className="project-carousel">
                  {allProjects.map((project, index) => (
                    <div 
                      key={project.id} 
                      className={`carousel-item ${index === currentState.activeProject ? 'active' : ''}`}
                      data-title={project.name}
                      onClick={() => {
                        if (project.id === 'Cybersecurity') {
                          window.location.href = '/cyber';
                        } else {
                          updateApexState({ activeProject: index });
                        }
                      }}
                    >
                      <img src={project.image} alt={project.name} />
                      <div className="carousel-overlay">
                        <span className="carousel-title">{project.name}</span>
                        {/* description removed as requested */}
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
      )}

      {/* Gallery Section */}
      {currentState.activeTab === 'gallery' && (
        <section id="gallery" className="gallery">
          <div className="gallery-container">
            <div className="gallery-image">
              <img src="/APEX TECH MAIN.png" alt="APEX Tech Main Hub" />
            </div>
            <div className="gallery-content">
              <h2 className="section-title">Discover Our Gallery</h2>
              <p className="section-subtitle">
                Explore moments from our events, robot deployments, and team efforts.
              </p>
              <button className="gallery-cta">Explore Gallery</button>
            </div>
          </div>
        </section>
      )}

      {/* Gallery Modal */}
      {currentState.isGalleryModalOpen && (
        <div className="gallery-modal" onClick={() => updateApexState({ isGalleryModalOpen: false })}>
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="gallery-modal-close"
              onClick={() => updateApexState({ isGalleryModalOpen: false })}
            >
              ×
            </button>
            <div className="gallery-modal-image">
              <img src={galleryItems[currentState.activeGalleryItem].image} alt={galleryItems[currentState.activeGalleryItem].name} />
            </div>
            <div className="gallery-modal-info">
              <h3 className="gallery-modal-title">{galleryItems[currentState.activeGalleryItem].name}</h3>
              <p className="gallery-modal-description">
                Detailed view of {galleryItems[currentState.activeGalleryItem].name} showcasing our advanced technology and innovation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      {currentState.activeTab === 'contact' && (
        <section id="contact" className="contact">
          <div className="contact-container">
            <div className="contact-content">
              <h2 className="section-title">Want to Collaborate or Learn More?</h2>
              <p className="contact-description">
                We're always open to new ideas, research and partnerships across robotics, GIS, and spatial intelligence domains.
              </p>
              <button className="contact-cta">Contact Us</button>
            </div>
            <div className="contact-image">
              <img src="/APEX TECH MAIN.png" alt="APEX Tech Main Hub" className="contact-banner" />
            </div>
          </div>
        </section>
      )}

      {/* Footer matching the image design */}
      <footer className="apex-footer">
        <div className="apex-footer-container">
          <div className="apex-footer-content">
            {/* Left Column - Company Info */}
            <div className="apex-footer-brand">
              <div className="apex-footer-logo">
                <span className="apex-logo-ck">CK</span>
                <span className="apex-logo-text">CARLTECK</span>
              </div>
              <div className="apex-footer-address">
                Bluechip Labs, BUITEMS Takatu Campus, Airport Road, Quetta, Pk.
              </div>
            </div>

            {/* Middle Column - Quick Links and Projects */}
            <div className="apex-footer-middle">
              <div className="apex-footer-section">
                <h4 className="apex-footer-title">Quick Links</h4>
                <div className="apex-footer-links">
                  <a href="#home" className="apex-footer-link">Home</a>
                  <a href="#about" className="apex-footer-link">About</a>
                  <a href="#products" className="apex-footer-link">Products</a>
                  <a href="#gallery" className="apex-footer-link">Gallery</a>
                  <a href="#contact" className="apex-footer-link">Contact</a>
                </div>
              </div>
              
              <div className="apex-footer-separator"></div>
              
              <div className="apex-footer-section">
                <h4 className="apex-footer-title">Projects</h4>
                <div className="apex-footer-links">
                  <a href="#products" className="apex-footer-link">Ad Rover</a>
                  <a href="#products" className="apex-footer-link">Waiter Bot</a>
                  <a href="#products" className="apex-footer-link">Smart Bot</a>
                  <a href="#products" className="apex-footer-link">Snake Bot</a>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Info */}
            <div className="apex-footer-contact">
              <div className="apex-footer-separator"></div>
              
              <div className="apex-contact-item">
                <div className="apex-contact-label">CEO / Founder</div>
                <div className="apex-contact-detail">
                  <span className="apex-contact-icon">📞</span>
                  <span className="apex-contact-text">+92 343 8028866</span>
                </div>
              </div>
              
              <div className="apex-contact-item">
                <div className="apex-contact-label">Business Development Manager</div>
                <div className="apex-contact-detail">
                  <span className="apex-contact-icon">📞</span>
                  <span className="apex-contact-text">+92 304 8332219</span>
                </div>
              </div>
              
              <div className="apex-contact-item">
                <div className="apex-contact-label">Email</div>
                <div className="apex-contact-detail">
                  <span className="apex-contact-icon">✉️</span>
                  <span className="apex-contact-text">info@carlteck.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default ApexTech;
