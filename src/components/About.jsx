import React from 'react';
import { Briefcase, Award, GraduationCap } from 'lucide-react';

export default function About() {
  const timeline = [
    {
      year: '2024 - Present',
      title: 'Senior Frontend Engineer',
      company: 'TechCorp Solutions',
      description: 'Architecting modern micro-frontends and optimizing core product dashboards.',
      icon: Briefcase,
    },
    {
      year: '2022 - 2024',
      title: 'Full-Stack Developer',
      company: 'AppInnovate',
      description: 'Built React dashboards, Node.js APIs, and managed database migrations.',
      icon: Briefcase,
    },
    {
      year: '2020 - 2022',
      title: 'Software Developer',
      company: 'PixelPerfect Agency',
      description: 'Developed high-quality custom web interfaces and client portals.',
      icon: Award,
    },
    {
      year: '2016 - 2020',
      title: 'B.S. Computer Science',
      company: 'Global Tech University',
      description: 'Specialized in Software Engineering and Database architectures.',
      icon: GraduationCap,
    },
  ];

  return (
    <div className="about-page">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">My professional journey and background</p>
      </div>
      <div className="about-grid">
        <div className="about-bio">
          <h3>Who I Am</h3>
          <p>
            I am a software engineer dedicated to building seamless digital experiences. With over 5 years of industry experience, I thrive at the intersection of beautiful interface layout and robust architecture.
          </p>
          <p>
            My philosophy centers on creating intuitive, fast-loading tools that enable users to get work done quickly and cleanly.
          </p>
          <div className="about-stats">
            <div className="stat-card glass-panel">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years Exp</span>
            </div>
            <div className="stat-card glass-panel">
              <span className="stat-number">30+</span>
              <span className="stat-label">Projects</span>
            </div>
          </div>
        </div>
        <div className="about-timeline">
          <h3>Professional Timeline</h3>
          <div className="timeline-container">
            {timeline.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="timeline-item">
                  <div className="timeline-icon">
                    <Icon size={16} />
                  </div>
                  <div className="timeline-content">
                    <span className="timeline-date">{item.year}</span>
                    <h4 className="timeline-title">{item.title}</h4>
                    <span className="timeline-company">{item.company}</span>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
