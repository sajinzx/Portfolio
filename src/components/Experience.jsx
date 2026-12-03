import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config/data';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>The Experience</h2>

        <div className="experience-list">
          {CONFIG.experience.map((item, index) => (
            <motion.div
              key={index}
              className="experience-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="experience-dot"></div>
              <div className="experience-content">
                <span className="experience-period">{item.period}</span>
                <h3 className="experience-role">{item.role}</h3>
                <h4 className="experience-org">{item.org}</h4>
                <p className="experience-description">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
