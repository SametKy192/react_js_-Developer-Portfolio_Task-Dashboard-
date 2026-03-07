import React from 'react';

export default function About() {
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
        </div>
      </div>
    </div>
  );
}
