
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { Project, SiteSettings } from './types';
import { INITIAL_PROJECTS, INITIAL_SETTINGS } from './constants';

const App: React.FC = () => {
  // Persistence logic using localStorage
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('yeodam_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('yeodam_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('yeodam_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('yeodam_settings', JSON.stringify(settings));
  }, [settings]);

  return (
    <Router>
      <Layout siteTitle={settings.siteTitle}>
        <Routes>
          <Route path="/" element={<Home projects={projects} />} />
          <Route path="/portfolio" element={<Portfolio projects={projects} />} />
          <Route path="/about" element={<About settings={settings} />} />
          <Route path="/contact" element={<Contact settings={settings} />} />
          <Route 
            path="/admin" 
            element={
              <Admin 
                projects={projects} 
                settings={settings} 
                onUpdateProjects={setProjects}
                onUpdateSettings={setSettings}
              />
            } 
          />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
