import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiEye } from 'react-icons/fi';
import { CONFIG } from '../config/data';
import './Resume.css';

const Resume = () => {
  return (
    <section id="resume" className="section resume-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>The Dossier</h2>
        
        <div className="resume-container">
          <div className="resume-preview">
            <div className="resume-header">
              <h3>{CONFIG.personal.name}</h3>
              <p>Confidential Document</p>
            </div>
            <div className="resume-body">
              <div className="resume-line"></div>
              <div className="resume-line"></div>
              <div className="resume-line short"></div>
              <br/>
              <div className="resume-line"></div>
              <div className="resume-line"></div>
              <div className="resume-line"></div>
              <div className="resume-line short"></div>
            </div>
          </div>
          
          <div className="resume-actions">
            <p className="resume-text">
              A comprehensive overview of my professional experience, education, and technical background.
            </p>
            <div className="resume-buttons">
              <a href={CONFIG.personal.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <FiEye className="btn-icon" /> View Resume
              </a>
              <a href={CONFIG.personal.resumeUrl} download className="btn">
                <FiDownload className="btn-icon" /> Download PDF
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
