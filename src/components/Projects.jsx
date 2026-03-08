import React from 'react';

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
  return (
    <div className="projects-page">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Some of my recent engineering projects</p>
      </div>
      <div className="projects-grid">
        {initialProjects.map((project, idx) => (
          <div key={idx} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
