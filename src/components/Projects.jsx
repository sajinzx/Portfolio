import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { CONFIG } from '../config/data';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const projects = CONFIG.projects.filter(p => filter === 'All' || p.category === filter);

  const filters = ['All', 'Web', 'ML'];

  return (
    <section id="projects" className="section projects-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>The Projects</h2>

        <div className="project-filters">
          {filters.map((f, i) => (
            <button 
              key={i} 
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="project-header">
                <h3 className="project-title">{project.name}</h3>
                <div className="project-links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" title="Live site"><FiExternalLink /></a>
                  )}
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer"><FiGithub /></a>
                  )}
                </div>
              </div>

              <span className="project-status">{project.status}</span>

              <ul className="project-highlights">
                {project.highlights.map((h, i) => <li key={i}>{h}</li>)}
              </ul>

              <div className="project-footer">
                <span className="project-language">{project.tech}</span>
                <div className="project-stats">
                  <span>{project.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="view-all-container">
          <a href={`https://github.com/${CONFIG.personal.githubUsername}`} target="_blank" rel="noreferrer" className="btn">
            View All Projects
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
