import React, { useState } from 'react';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';

const initialProjects = [
  {
    title: 'E-Commerce Platform API',
    description: 'A robust Node.js microservice architecture for high-traffic inventory and payment dispatch.',
    category: 'Backend',
    tags: ['Node.js', 'Express', 'Redis', 'Docker'],
    github: 'https://github.com/example/ecommerce-api',
    demo: '#',
  },
  {
    title: 'AetherFinance Dashboard',
    description: 'Sleek financial tracker showing real-time budget trends, animated SVG graphs, and dark mode.',
    category: 'Frontend',
    tags: ['React', 'CSS Modules', 'SVG Charts', 'LocalStorage'],
    github: 'https://github.com/example/aetherfinance',
    demo: '#',
  },
  {
    title: 'AI Prompt Playground',
    description: 'Prompt testing sandbox that interfaces with OpenAI & Anthropic APIs to log output analytics.',
    category: 'Fullstack',
    tags: ['Next.js', 'PostgreSQL', 'Tailwind', 'AI API'],
    github: 'https://github.com/example/prompt-play',
    demo: '#',
  },
  {
    title: 'Fitness Tracker App',
    description: 'Cross-platform mobile application utilizing device sensors to monitor workout progress.',
    category: 'Mobile',
    tags: ['React Native', 'Expo', 'Redux Toolkit'],
    github: 'https://github.com/example/fitness-track',
    demo: '#',
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Frontend', 'Backend', 'Fullstack', 'Mobile'];

  const filteredProjects = activeFilter === 'All'
    ? initialProjects
    : initialProjects.filter(p => p.category === activeFilter);

  return (
    <div className="projects-page">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Some of my recent engineering projects</p>
      </div>

      <div className="filters-container">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="project-card glass-panel">
            <div className="project-header">
              <FolderGit2 className="project-icon" size={24} />
              <div className="project-links">
                <a href={project.github} className="project-link">
                  <Github size={18} />
                </a>
                <a href={project.demo} className="project-link">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>
            </div>
            <div className="project-footer">
              <div className="project-tags">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
