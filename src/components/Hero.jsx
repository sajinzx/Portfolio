import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config/data';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="hero-title">{CONFIG.personal.name}</h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="hero-divider"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <p className="hero-tagline">"{CONFIG.personal.tagline}"</p>
        </motion.div>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href={CONFIG.personal.resumeUrl} target="_blank" rel="noreferrer" className="btn">View Resume</a>
          <a href="#contact" className="btn">Contact Me</a>
        </motion.div>
      </div>
      <div className="hero-vignette"></div>
    </section>
  );
};

export default Hero;
