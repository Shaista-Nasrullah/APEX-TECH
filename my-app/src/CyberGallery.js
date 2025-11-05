import React, { useState } from 'react';
import './CyberGallery.css';

function CyberGallery() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const videoData = [
    {
      id: 0,
      title: "Cyber Platform Demo",
      video: "/cyber-platform-demo.mp4",
      thumbnail: "/CYBER PLATFORM.jpg"
    },
    {
      id: 1,
      title: "Security Suite",
      video: "/security-suite-demo.mp4",
      thumbnail: "/SECURITY SUITE.jpg"
    },
    {
      id: 2,
      title: "Cyber Analytics",
      video: "/cyber-analytics-demo.mp4",
      thumbnail: "/CYBER ANALYTICS.jpg"
    },
    {
      id: 3,
      title: "Network Tracking",
      video: "/network-tracking-demo.mp4",
      thumbnail: "/NETWORK TRACKING.jpg"
    }
  ];

  const handleThumbnailClick = (index) => {
    setActiveVideo(index);
    // Force video to reload with new source
    const video = document.querySelector('.cyber-gallery-main-video');
    if (video) {
      video.load();
    }
  };

  const handleVideoClick = () => {
    setIsVideoModalOpen(true);
  };
  return (
    <div className="cyber-gallery-page">
      {/* Gallery Header */}
      <nav className="cyber-gallery-nav">
        <div className="cyber-gallery-nav-container">
          <div className="cyber-gallery-logo">
            <a href="/cyber" className="cyber-gallery-logo-link">
              <img src="/cyberhub.png" alt="Cyber Gallery" className="cyber-gallery-logo-img" />
              <span className="cyber-gallery-logo-text">CYBER GALLERY</span>
            </a>
          </div>
          
          <ul className="cyber-gallery-nav-list">
            <li className="cyber-gallery-nav-item">
              <a href="/cyber" className="cyber-gallery-nav-link">Home</a>
            </li>
            <li className="cyber-gallery-nav-item">
              <a href="/cyber/gallery" className="cyber-gallery-nav-link active">Gallery</a>
            </li>
            <li className="cyber-gallery-nav-item">
              <a href="/cyber/learn-more" target="_blank" rel="noopener noreferrer" className="cyber-gallery-nav-link">About</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Gallery Content */}
      <div className="cyber-gallery-page-container">
        <div className="cyber-gallery-page-content">
          <h1 className="cyber-gallery-page-title">Our Cyber Gallery</h1>
          <hr className="cyber-gallery-divider" />
          
          <div className="cyber-gallery-main-content">
            <div className="cyber-gallery-left">
              <h2 className="cyber-gallery-section-title">Cyber Platform Live Demo - Advanced Security Analysis and Visualization</h2>
              <p className="cyber-gallery-description">
                Our comprehensive Cyber Platform showcases cutting-edge security analysis capabilities, delivering real-time network data processing and interactive security solutions. The platform integrates advanced algorithms for threat analysis, security insights, and network monitoring, providing powerful tools for decision-making and strategic planning.
              </p>
            </div>
            
            <div className="cyber-gallery-right">
              <div className="cyber-gallery-video">
                <video 
                  key={activeVideo}
                  controls 
                  className="cyber-gallery-main-video"
                  onClick={handleVideoClick}
                  poster={videoData[activeVideo].thumbnail}
                >
                  <source src={videoData[activeVideo].video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="cyber-video-title-overlay">
                  <span className="cyber-video-title-text">{videoData[activeVideo].title}</span>
                </div>
              </div>
              
              <div className="cyber-gallery-thumbnails">
                {videoData.map((item, index) => (
                  <div 
                    key={item.id}
                    className={`cyber-gallery-thumb-container ${activeVideo === index ? 'active' : ''}`}
                    onClick={() => handleThumbnailClick(index)}
                  >
                    <img 
                      src={item.thumbnail} 
                      alt={item.title} 
                      className="cyber-gallery-thumb" 
                    />
                    <span className="cyber-gallery-thumb-label">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Second Gallery Section */}
          <div className="cyber-gallery-main-content cyber-gallery-section-2">
            <div className="cyber-gallery-left cyber-gallery-images-left">
              <div className="cyber-gallery-main-image">
                <img src="/SECURITY SUITE.jpg" alt="Security Suite Interface" className="cyber-gallery-large-img" />
              </div>
              
              <div className="cyber-gallery-small-thumbnails">
                <img src="/CYBER ANALYTICS.jpg" alt="Cyber Analytics Dashboard" className="cyber-gallery-small-thumb" />
                <img src="/NETWORK TRACKING.jpg" alt="Network Tracking System" className="cyber-gallery-small-thumb" />
                <img src="/CYBER PLATFORM.jpg" alt="Cyber Platform Overview" className="cyber-gallery-small-thumb" />
              </div>
            </div>
            
            <div className="cyber-gallery-right cyber-gallery-text-right">
              <h2 className="cyber-gallery-section-title">Security Suite Deployment - Professional Cybersecurity and Network Intelligence</h2>
              <p className="cyber-gallery-description">
                Our Security Suite represents the pinnacle of professional cybersecurity tools, featuring high-precision network data processing and advanced visualization techniques. The system delivers comprehensive security solutions for enterprise planning, network monitoring, and infrastructure development, enabling organizations to make informed decisions based on accurate cyber intelligence.
              </p>
            </div>
          </div>
          
          {/* Third Gallery Section */}
          <div className="cyber-gallery-main-content cyber-gallery-section-3">
            <div className="cyber-gallery-left cyber-gallery-text-left">
              <h2 className="cyber-gallery-section-title">Strategic Cyber Development and Technical Innovation</h2>
              <p className="cyber-gallery-description">
                Our team's technical expertise drives continuous innovation in cyber technology development. We focus on advancing network data processing algorithms, enhancing real-time security tracking capabilities, and optimizing cybersecurity information systems for enterprise-level applications. Our collaborative approach ensures cutting-edge solutions for complex security challenges.
              </p>
            </div>
            
            <div className="cyber-gallery-right cyber-gallery-images-right">
              <div className="cyber-gallery-main-image">
                <img src="/NETWORK TRACKING.jpg" alt="Network Tracking Operations" className="cyber-gallery-large-img" />
              </div>
              
              <div className="cyber-gallery-small-thumbnails">
                <img src="/CYBER ANALYTICS.jpg" alt="Data Analysis Interface" className="cyber-gallery-small-thumb" />
                <img src="/CYBER PLATFORM.jpg" alt="Platform Architecture" className="cyber-gallery-small-thumb" />
                <img src="/SECURITY SUITE.jpg" alt="Security Tools" className="cyber-gallery-small-thumb" />
                <img src="/NETWORK TRACKING.jpg" alt="Tracking Systems" className="cyber-gallery-small-thumb" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="cyber-video-modal" onClick={() => setIsVideoModalOpen(false)}>
          <div className="cyber-video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="cyber-video-modal-close"
              onClick={() => setIsVideoModalOpen(false)}
            >
              ×
            </button>
            <div className="cyber-video-modal-player">
              <video 
                controls 
                autoPlay
                className="cyber-video-modal-video"
              >
                <source src={videoData[activeVideo].video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="cyber-video-modal-info">
              <h3 className="cyber-video-modal-title">{videoData[activeVideo].title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CyberGallery;
