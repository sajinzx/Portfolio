import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { CONFIG } from '../config/data';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>Make an Offer I Can't Refuse</h2>
        
        <div className="contact-container">
          <p className="contact-text">
            Whether you have a project in mind, a question, or just want to connect, my inbox is always open. Let's build something remarkable.
          </p>
          
          <a href={`mailto:${CONFIG.personal.email}`} className="btn btn-primary contact-btn">
            Get in Touch
          </a>
          
          <div className="contact-links">
            <a href={`mailto:${CONFIG.personal.email}`} className="contact-icon" title="Email">
              <FiMail />
            </a>
            <a href={`https://github.com/${CONFIG.personal.githubUsername}`} target="_blank" rel="noreferrer" className="contact-icon" title="GitHub">
              <FiGithub />
            </a>
            <a href={`https://linkedin.com/in/${CONFIG.personal.linkedinUsername}`} target="_blank" rel="noreferrer" className="contact-icon" title="LinkedIn">
              <FiLinkedin />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
