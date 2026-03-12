import React, { useState, useEffect } from 'react';

const skillsData = [
  {
    category: 'Frontend Technologies',
    items: [
      { name: 'React / Next.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'HTML5 & Vanilla CSS', level: 90 },
      { name: 'TypeScript', level: 85 }
    ]
  },
  {
    category: 'Backend & Databases',
    items: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'REST APIs & GraphQL', level: 88 },
      { name: 'PostgreSQL & MongoDB', level: 80 },
      { name: 'Redis Caching', level: 70 }
    ]
  },
  {
    category: 'DevOps & Tools',
    items: [
      { name: 'Git & Git Workflows', level: 92 },
      { name: 'Docker Containers', level: 75 },
      { name: 'CI/CD & Github Actions', level: 78 },
      { name: 'AWS Services (S3, EC2)', level: 70 }
    ]
  }
];

export default function Skills() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="skills-page">
      <div className="section-header">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">My core competencies and proficiency levels</p>
      </div>
      <div className="skills-grid">
        {skillsData.map((group, idx) => (
          <div key={idx} className="skills-category-card glass-panel">
            <h3 className="skills-group-title">{group.category}</h3>
            <div className="skills-list">
              {group.items.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: animate ? `${skill.level}%` : '0%',
                        transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// gradient loads
