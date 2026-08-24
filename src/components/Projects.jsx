import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar, FiGitBranch } from 'react-icons/fi';
import { CONFIG } from '../config/data';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${CONFIG.personal.githubUsername}/repos?sort=updated&per_page=6`);
        if (response.ok) {
          const data = await response.json();
          // Filter out forks or keep them depending on preference, here we keep all or filter forks
          const validProjects = data.filter(repo => !repo.fork);
          setProjects(validProjects);
        }
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filters = ['All', 'Web', 'AI', 'IoT', 'C++'];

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

        {loading ? (
          <p className="loading-text">Retrieving dossier...</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div 
                className="project-card" 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="project-header">
                  <h3 className="project-title">{project.name}</h3>
                  <div className="project-links">
                    {project.homepage && (
                      <a href={project.homepage} target="_blank" rel="noreferrer"><FiExternalLink /></a>
                    )}
                    <a href={project.html_url} target="_blank" rel="noreferrer"><FiGithub /></a>
                  </div>
                </div>
                
                <p className="project-description">
                  {project.description || "No description provided for this repository."}
                </p>
                
                <div className="project-footer">
                  <span className="project-language">{project.language || "Code"}</span>
                  <div className="project-stats">
                    <span><FiStar /> {project.stargazers_count}</span>
                    <span><FiGitBranch /> {project.forks_count}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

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
