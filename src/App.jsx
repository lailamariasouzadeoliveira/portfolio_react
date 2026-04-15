import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsSection from './components/ProjectsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PlexusCanvas from './components/PlexusCanvas';
import './App.css';

function App() {
  return (
    <div className="app">
      <PlexusCanvas />
      <Header />
      <main>
        <Hero />
        <About />
        <ProjectsSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
