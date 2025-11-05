import React, { useState, useEffect } from 'react';
import './CyberCollaboration.css';

function CyberCollaboration() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`cyber-collaboration ${isLoaded ? 'loaded' : ''}`}>
      {/* Background Effects */}
      <div className="cyber-collab-bg-effects">
        <div className="cyber-collab-particles"></div>
        <div className="cyber-collab-network-lines"></div>
      </div>

      {/* Header */}
      <header className="cyber-collab-header">
        <div className="cyber-collab-nav">
          <div className="cyber-collab-logo">
            <div className="cyber-collab-gear-icon">⚙️</div>
            <span className="cyber-collab-logo-text">CyberSolarr's Ins</span>
          </div>
          <nav className="cyber-collab-nav-links">
            <a href="#features" className="cyber-collab-nav-link">Features</a>
            <a href="#pricing" className="cyber-collab-nav-link">Pricing</a>
            <a href="#contact" className="cyber-collab-nav-link">Contact</a>
          </nav>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="cyber-collab-main">
        <div className="cyber-collab-hero">
          <h1 className="cyber-collab-title">
            <span className="cyber-collab-title-blue">CYBER</span>
            <span className="cyber-collab-title-white"> COLLABORATION HUB</span>
          </h1>
          
          <p className="cyber-collab-subtitle">
            Uniting Data. Empowering Decisions. Together.
          </p>

          {/* World Map Graphic */}
          <div className="cyber-collab-world-map">
            <div className="cyber-collab-map-dots">
              {[...Array(50)].map((_, i) => (
                <div 
                  key={i} 
                  className="cyber-collab-dot"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                ></div>
              ))}
            </div>
            <div className="cyber-collab-connection-lines">
              {[...Array(8)].map((_, i) => (
                <div 
                  key={i} 
                  className="cyber-collab-line"
                  style={{
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* Interactive Circle Graphic */}
          <div className="cyber-collab-circle-graphic">
            <div className="cyber-collab-circle-outer">
              <div className="cyber-collab-circle-inner">
                <div className="cyber-collab-circle-center"></div>
                <div className="cyber-collab-circle-item" style={{ transform: 'rotate(0deg) translateY(-60px)' }}>
                  <span>BUILD</span>
                </div>
                <div className="cyber-collab-circle-item" style={{ transform: 'rotate(120deg) translateY(-60px)' }}>
                  <span>COLLABORATE</span>
                </div>
                <div className="cyber-collab-circle-item" style={{ transform: 'rotate(240deg) translateY(-60px)' }}>
                  <span>DEPLOY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Button */}
          <button className="cyber-collab-cta">
            JOIN THE NETWORK
          </button>

          <p className="cyber-collab-tagline">
            Uniting Data. Empowering Decisions. Together.
          </p>
        </div>

        {/* Features Section */}
        <section className="cyber-collab-features">
          <div className="cyber-collab-feature">
            <div className="cyber-collab-feature-icon">
              <div className="cyber-collab-satellite-icon">📡</div>
            </div>
            <h3 className="cyber-collab-feature-title">REAL-TIME DATA SHARING</h3>
            <p className="cyber-collab-feature-description">
              Access and share spatial information instantly, across platforms, and organizations.
            </p>
          </div>

          <div className="cyber-collab-feature">
            <div className="cyber-collab-feature-icon">
              <div className="cyber-collab-gear-icon">⚙️⚙️</div>
            </div>
            <h3 className="cyber-collab-feature-title">JOINT PROJECT WORKSPACES</h3>
            <p className="cyber-collab-feature-description">
              Co-create maps, data, analysis, and reports in collaborative, shared environments.
            </p>
          </div>

          <div className="cyber-collab-feature">
            <div className="cyber-collab-feature-icon">
              <div className="cyber-collab-chart-icon">📊</div>
            </div>
            <h3 className="cyber-collab-feature-title">INTEGRATED ANALYTICAL TOOLS</h3>
            <p className="cyber-collab-feature-description">
              Leverage combined computational power for deeper insights and predictive modeling.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="cyber-collab-footer">
        <div className="cyber-collab-footer-content">
          <div className="cyber-collab-footer-left">
            <a href="#partnerships" className="cyber-collab-footer-link">
              <span className="cyber-collab-diamond">◆</span>
              Global Partnerships
            </a>
            <a href="#pricing" className="cyber-collab-footer-link">Pricing</a>
            <a href="#contact" className="cyber-collab-footer-link">Contact</a>
          </div>

          <div className="cyber-collab-footer-center">
            <div className="cyber-collab-partner">
              <div className="cyber-collab-globe-icon">🌍</div>
              <span>CyberSolutions Inc.</span>
            </div>
            <div className="cyber-collab-partner">
              <div className="cyber-collab-wave-icon">🌊</div>
              <span>CyberPulse</span>
            </div>
          </div>

          <div className="cyber-collab-footer-right">
            <span className="cyber-collab-footer-text">
              <span className="cyber-collab-square-icon">■</span>
              Cyber Pulse Advanced Analytics
            </span>
            <div className="cyber-collab-social">
              <a href="#" className="cyber-collab-social-link">🐦</a>
              <a href="#" className="cyber-collab-social-link">📷</a>
              <a href="#" className="cyber-collab-social-link">✉️</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CyberCollaboration;
