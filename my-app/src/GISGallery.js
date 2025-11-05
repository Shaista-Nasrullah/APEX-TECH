import React, { useState } from 'react';
import './GISGallery.css';

function GISGallery() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const videoData = [
    {
      id: 0,
      title: "GIS Platform Demo",
      video: "/gis-platform-demo.mp4",
      thumbnail: "/GIS PLATFORM.jpg"
    },
    {
      id: 1,
      title: "Mapping Suite",
      video: "/mapping-suite-demo.mp4",
      thumbnail: "/MAPPING SUITE.jpg"
    },
    {
      id: 2,
      title: "Geo Analytics",
      video: "/geo-analytics-demo.mp4",
      thumbnail: "/GEO ANALYTICS.jpg"
    },
    {
      id: 3,
      title: "Satellite Tracking",
      video: "/satellite-tracking-demo.mp4",
      thumbnail: "/SATELLITE TRACKING.jpg"
    }
  ];

  const handleThumbnailClick = (index) => {
    setActiveVideo(index);
    // Force video to reload with new source
    const video = document.querySelector('.gis-gallery-main-video');
    if (video) {
      video.load();
    }
  };

  const handleVideoClick = () => {
    setIsVideoModalOpen(true);
  };
  return (
    <div className="gis-gallery-page">
      {/* Gallery Header */}
      <nav className="gis-gallery-nav">
        <div className="gis-gallery-nav-container">
          <div className="gis-gallery-logo">
            <a href="/gis" className="gis-gallery-logo-link">
              <img src="/gishub.png" alt="GIS Gallery" className="gis-gallery-logo-img" />
              <span className="gis-gallery-logo-text">GIS GALLERY</span>
            </a>
          </div>
          
          <ul className="gis-gallery-nav-list">
            <li className="gis-gallery-nav-item">
              <a href="/gis" className="gis-gallery-nav-link">Home</a>
            </li>
            <li className="gis-gallery-nav-item">
              <a href="/gis/gallery" className="gis-gallery-nav-link active">Gallery</a>
            </li>
            <li className="gis-gallery-nav-item">
              <a href="/gis/learn-more" target="_blank" rel="noopener noreferrer" className="gis-gallery-nav-link">About</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Gallery Content */}
      <div className="gis-gallery-page-container">
        <div className="gis-gallery-page-content">
          <h1 className="gis-gallery-page-title">Our GIS Gallery</h1>
          <hr className="gis-gallery-divider" />
          
          <div className="gis-gallery-main-content">
            <div className="gis-gallery-left">
              <h2 className="gis-gallery-section-title">GIS Platform Live Demo - Advanced Spatial Analysis and Visualization</h2>
              <p className="gis-gallery-description">
                Our comprehensive GIS Platform showcases cutting-edge spatial analysis capabilities, delivering real-time geographic data processing and interactive mapping solutions. The platform integrates advanced algorithms for terrain analysis, demographic insights, and environmental monitoring, providing powerful tools for decision-making and strategic planning.
              </p>
            </div>
            
            <div className="gis-gallery-right">
              <div className="gis-gallery-video">
                <video 
                  key={activeVideo}
                  controls 
                  className="gis-gallery-main-video"
                  onClick={handleVideoClick}
                  poster={videoData[activeVideo].thumbnail}
                >
                  <source src={videoData[activeVideo].video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="gis-video-title-overlay">
                  <span className="gis-video-title-text">{videoData[activeVideo].title}</span>
                </div>
              </div>
              
              <div className="gis-gallery-thumbnails">
                {videoData.map((item, index) => (
                  <div 
                    key={item.id}
                    className={`gis-gallery-thumb-container ${activeVideo === index ? 'active' : ''}`}
                    onClick={() => handleThumbnailClick(index)}
                  >
                    <img 
                      src={item.thumbnail} 
                      alt={item.title} 
                      className="gis-gallery-thumb" 
                    />
                    <span className="gis-gallery-thumb-label">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Second Gallery Section */}
          <div className="gis-gallery-main-content gis-gallery-section-2">
            <div className="gis-gallery-left gis-gallery-images-left">
              <div className="gis-gallery-main-image">
                <img src="/MAPPING SUITE.jpg" alt="Mapping Suite Interface" className="gis-gallery-large-img" />
              </div>
              
              <div className="gis-gallery-small-thumbnails">
                <img src="/GEO ANALYTICS.jpg" alt="Geographic Analytics Dashboard" className="gis-gallery-small-thumb" />
                <img src="/SATELLITE TRACKING.jpg" alt="Satellite Tracking System" className="gis-gallery-small-thumb" />
                <img src="/GIS PLATFORM.jpg" alt="GIS Platform Overview" className="gis-gallery-small-thumb" />
              </div>
            </div>
            
            <div className="gis-gallery-right gis-gallery-text-right">
              <h2 className="gis-gallery-section-title">Mapping Suite Deployment - Professional Cartography and Spatial Intelligence</h2>
              <p className="gis-gallery-description">
                Our Mapping Suite represents the pinnacle of professional cartography tools, featuring high-precision spatial data processing and advanced visualization techniques. The system delivers comprehensive mapping solutions for urban planning, environmental monitoring, and infrastructure development, enabling organizations to make informed decisions based on accurate geographic intelligence.
              </p>
            </div>
          </div>
          
          {/* Third Gallery Section */}
          <div className="gis-gallery-main-content gis-gallery-section-3">
            <div className="gis-gallery-left gis-gallery-text-left">
              <h2 className="gis-gallery-section-title">Strategic GIS Development and Technical Innovation</h2>
              <p className="gis-gallery-description">
                Our team's technical expertise drives continuous innovation in GIS technology development. We focus on advancing spatial data processing algorithms, enhancing real-time satellite tracking capabilities, and optimizing geographic information systems for enterprise-level applications. Our collaborative approach ensures cutting-edge solutions for complex spatial challenges.
              </p>
            </div>
            
            <div className="gis-gallery-right gis-gallery-images-right">
              <div className="gis-gallery-main-image">
                <img src="/SATELLITE TRACKING.jpg" alt="Satellite Tracking Operations" className="gis-gallery-large-img" />
              </div>
              
              <div className="gis-gallery-small-thumbnails">
                <img src="/GEO ANALYTICS.jpg" alt="Data Analysis Interface" className="gis-gallery-small-thumb" />
                <img src="/GIS PLATFORM.jpg" alt="Platform Architecture" className="gis-gallery-small-thumb" />
                <img src="/MAPPING SUITE.jpg" alt="Cartography Tools" className="gis-gallery-small-thumb" />
                <img src="/SATELLITE TRACKING.jpg" alt="Tracking Systems" className="gis-gallery-small-thumb" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="gis-video-modal" onClick={() => setIsVideoModalOpen(false)}>
          <div className="gis-video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="gis-video-modal-close"
              onClick={() => setIsVideoModalOpen(false)}
            >
              ×
            </button>
            <div className="gis-video-modal-player">
              <video 
                controls 
                autoPlay
                className="gis-video-modal-video"
              >
                <source src={videoData[activeVideo].video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="gis-video-modal-info">
              <h3 className="gis-video-modal-title">{videoData[activeVideo].title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GISGallery;
