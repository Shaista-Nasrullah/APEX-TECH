import React, { useState, useEffect } from 'react';
import './GISCollaboration.css';

function GISCollaboration() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`gis-collaboration ${isLoaded ? 'loaded' : ''}`}>
      {/* Background Effects */}
      <div className="gis-collab-bg-effects">
        <div className="gis-collab-particles"></div>
        <div className="gis-collab-network-lines"></div>
      </div>

      {/* Header */}
      <header className="gis-collab-header">
        <div className="gis-collab-nav">
          <div className="gis-collab-logo">
            <div className="gis-collab-gear-icon">⚙️</div>
            <span className="gis-collab-logo-text">GeeSolarr's Ins</span>
          </div>
          <nav className="gis-collab-nav-links">
            <a href="#features" className="gis-collab-nav-link">Features</a>
            <a href="#pricing" className="gis-collab-nav-link">Pricing</a>
            <a href="#contact" className="gis-collab-nav-link">Contact</a>
          </nav>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="gis-collab-main">
        <div className="gis-collab-hero">
          <h1 className="gis-collab-title">
            <span className="gis-collab-title-blue">GIS</span>
            <span className="gis-collab-title-white"> COLLABORATION HUB</span>
          </h1>
          
          <p className="gis-collab-subtitle">
            Uniting Data. Empowering Decisions. Together.
          </p>

          {/* World Map Graphic */}
          <div className="gis-collab-world-map">
            <div className="gis-collab-map-dots">
              {[...Array(50)].map((_, i) => (
                <div 
                  key={i} 
                  className="gis-collab-dot"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                ></div>
              ))}
            </div>
            <div className="gis-collab-connection-lines">
              {[...Array(8)].map((_, i) => (
                <div 
                  key={i} 
                  className="gis-collab-line"
                  style={{
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* Interactive Circle Graphic */}
          <div className="gis-collab-circle-graphic">
            <div className="gis-collab-circle-outer">
              <div className="gis-collab-circle-inner">
                <div className="gis-collab-circle-center"></div>
                <div className="gis-collab-circle-item" style={{ transform: 'rotate(0deg) translateY(-60px)' }}>
                  <span>BUILD</span>
                </div>
                <div className="gis-collab-circle-item" style={{ transform: 'rotate(120deg) translateY(-60px)' }}>
                  <span>COLLABORATE</span>
                </div>
                <div className="gis-collab-circle-item" style={{ transform: 'rotate(240deg) translateY(-60px)' }}>
                  <span>DEPLOY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Button */}
          <button className="gis-collab-cta">
            JOIN THE NETWORK
          </button>

          <p className="gis-collab-tagline">
            Uniting Data. Empowering Decisions. Together.
          </p>
        </div>

        {/* Features Section */}
        <section className="gis-collab-features">
          <div className="gis-collab-feature">
            <div className="gis-collab-feature-icon">
              <div className="gis-collab-satellite-icon">📡</div>
            </div>
            <h3 className="gis-collab-feature-title">REAL-TIME DATA SHARING</h3>
            <p className="gis-collab-feature-description">
              Access and share spatial information instantly, across platforms, and organizations.
            </p>
          </div>

          <div className="gis-collab-feature">
            <div className="gis-collab-feature-icon">
              <div className="gis-collab-gear-icon">⚙️⚙️</div>
            </div>
            <h3 className="gis-collab-feature-title">JOINT PROJECT WORKSPACES</h3>
            <p className="gis-collab-feature-description">
              Co-create maps, data, analysis, and reports in collaborative, shared environments.
            </p>
          </div>

          <div className="gis-collab-feature">
            <div className="gis-collab-feature-icon">
              <div className="gis-collab-chart-icon">📊</div>
            </div>
            <h3 className="gis-collab-feature-title">INTEGRATED ANALYTICAL TOOLS</h3>
            <p className="gis-collab-feature-description">
              Leverage combined computational power for deeper insights and predictive modeling.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="gis-collab-footer">
        <div className="gis-collab-footer-content">
          <div className="gis-collab-footer-left">
            <a href="#partnerships" className="gis-collab-footer-link">
              <span className="gis-collab-diamond">◆</span>
              Global Partnerships
            </a>
            <a href="#pricing" className="gis-collab-footer-link">Pricing</a>
            <a href="#contact" className="gis-collab-footer-link">Contact</a>
          </div>

          <div className="gis-collab-footer-center">
            <div className="gis-collab-partner">
              <div className="gis-collab-globe-icon">🌍</div>
              <span>GeoSolutions Inc.</span>
            </div>
            <div className="gis-collab-partner">
              <div className="gis-collab-wave-icon">🌊</div>
              <span>EarthPulse</span>
            </div>
          </div>

          <div className="gis-collab-footer-right">
            <span className="gis-collab-footer-text">
              <span className="gis-collab-square-icon">■</span>
              Earth Pulse Advanced Analytics
            </span>
            <div className="gis-collab-social">
              <a href="#" className="gis-collab-social-link">🐦</a>
              <a href="#" className="gis-collab-social-link">📷</a>
              <a href="#" className="gis-collab-social-link">✉️</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default GISCollaboration;
