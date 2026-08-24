import React from 'react';
import { motion } from 'framer-motion';
import { FiMonitor, FiCpu, FiBook, FiFilm, FiTarget, FiBriefcase, FiAperture, FiTerminal } from 'react-icons/fi';
import { CONFIG } from '../config/data';
import './Interests.css';

const iconMap = {
  laptop: <FiMonitor />,
  brain: <FiAperture />,
  rocket: <FiTarget />,
  book: <FiBook />,
  film: <FiFilm />,
  puzzle: <FiTerminal />,
  cpu: <FiCpu />,
  briefcase: <FiBriefcase />
};

const Interests = () => {
  return (
    <section id="interests" className="section interests-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>Beyond the Code</h2>
        
        <div className="interests-grid">
          {CONFIG.interests.map((interest, index) => (
            <motion.div 
              key={index} 
              className="interest-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className="interest-icon">
                {iconMap[interest.icon] || <FiTarget />}
              </div>
              <h4 className="interest-title">{interest.title}</h4>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Interests;
