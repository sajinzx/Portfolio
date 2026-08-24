import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config/data';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>The Story</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>{CONFIG.personal.about}</p>
            <blockquote className="cinematic-quote">
              "Every project tells a story."
            </blockquote>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
