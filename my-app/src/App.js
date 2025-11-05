import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import ApexTech from './ApexTech';
import GISHub from './GISHub';
import GISHubLearnMore from './GISHubLearnMore';
import GISGallery from './GISGallery';
import GISCollaboration from './GISCollaboration';
import CyberHub from './CyberHub';
import CyberHubLearnMore from './CyberHubLearnMore';
import CyberGallery from './CyberGallery';
import CyberCollaboration from './CyberCollaboration';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<ApexTech />} />
        {/* GIS Routes */}
        <Route path="/gis" element={<GISHub />} />
        <Route path="/gis/learn-more" element={<GISHubLearnMore />} />
        <Route path="/gis/gallery" element={<GISGallery />} />
        <Route path="/gis-collaboration" element={<GISCollaboration />} />
        {/* CYBER Routes */}
        <Route path="/cyber" element={<CyberHub />} />
        <Route path="/cyber/learn-more" element={<CyberHubLearnMore />} />
        <Route path="/cyber/gallery" element={<CyberGallery />} />
        <Route path="/cyber-collaboration" element={<CyberCollaboration />} />
      </Routes>
    </div>
  );
}

export default App;