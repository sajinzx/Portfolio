import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Interests from './components/Interests';
import Books from './components/Books';
import Resume from './components/Resume';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SceneCanvas from './components/SceneCanvas';
import Terminal from './components/Terminal';

function App() {
  return (
    <>
      <SceneCanvas />
      <div className="content-overlay">
        <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Interests />
      <Books />
      <Resume />
      <Achievements />
      <Contact />
      <section id="terminal" style={{ width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0d1117', padding: '40px 0', pointerEvents: 'auto' }}>
        <Terminal />
      </section>
      <Footer />
      </div>
    </>
  );
}

export default App;
