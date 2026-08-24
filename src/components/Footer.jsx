import React from 'react';
import { CONFIG } from '../config/data';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-divider"></div>
      <div className="footer-content">
        <p className="copyright">
          {CONFIG.personal.name} &copy; {currentYear}
        </p>
        <div className="footer-links">
          <a href={`https://github.com/${CONFIG.personal.githubUsername}`} target="_blank" rel="noreferrer">GitHub</a>
          <span className="separator">|</span>
          <a href={`https://linkedin.com/in/${CONFIG.personal.linkedinUsername}`} target="_blank" rel="noreferrer">LinkedIn</a>
          <span className="separator">|</span>
          <a href={`mailto:${CONFIG.personal.email}`}>Email</a>
          <span className="separator">|</span>
          <a href={CONFIG.personal.resumeUrl} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
