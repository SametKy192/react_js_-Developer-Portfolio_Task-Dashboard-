import React from 'react';
import { Github, Flame, BookOpen, Star } from 'lucide-react';

export default function GithubStats() {
  const stats = {
    username: 'devsuite-user',
    totalCommits: 284,
    stars: 42,
    streak: 29
  };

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
      </div>
    </div>
  );
}
