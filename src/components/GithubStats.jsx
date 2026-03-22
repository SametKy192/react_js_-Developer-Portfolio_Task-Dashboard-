import React from 'react';
import { Github, Flame, BookOpen, Star } from 'lucide-react';

export default function GithubStats() {
  const stats = {
    username: 'devsuite-user',
    totalCommits: 284,
    stars: 42,
    streak: 29
  };

  const gridCells = Array.from({ length: 70 }, (_, i) => {
    let val = 0;
    if (i > 15 && i < 55) val = Math.floor(Math.random() * 4);
    else if (i % 6 === 0) val = Math.floor(Math.random() * 3);
    return val;
  });

  return (
    <div className="github-widget glass-panel">
      <div className="widget-header">
        <div className="github-user-info">
          <Github size={18} />
          <span>GitHub Stats</span>
        </div>
        <span className="github-username">@{stats.username}</span>
      </div>

      <div className="github-stats-grid">
        <div className="github-stat-card">
          <Flame size={16} className="stat-icon-streak" />
          <div className="stat-info">
            <span className="number">{stats.streak} Days</span>
            <span className="label">Streak</span>
          </div>
        </div>
        <div className="github-stat-card">
          <BookOpen size={16} className="stat-icon-commits" />
          <div className="stat-info">
            <span className="number">{stats.totalCommits}</span>
            <span className="label">Commits</span>
          </div>
        </div>
        <div className="github-stat-card">
          <Star size={16} className="stat-icon-stars" />
          <div className="stat-info">
            <span className="number">{stats.stars}</span>
            <span className="label">Stars</span>
          </div>
        </div>
      </div>

      <div className="github-contribution-section">
        <span className="contribution-title">Contribution Grid (March)</span>
        <div className="contribution-graph">
          {gridCells.map((val, idx) => (
            <div key={idx} className={`contrib-cell level-${val}`} />
          ))}
        </div>
        <div className="contribution-legend">
          <span>Less</span>
          <div className="contrib-cell level-0" />
          <div className="contrib-cell level-1" />
          <div className="contrib-cell level-2" />
          <div className="contrib-cell level-3" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
