import React from 'react';
import TodoManager from './TodoManager';
import Pomodoro from './Pomodoro';

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="section-header">
        <h2 className="section-title">Developer Dashboard</h2>
        <p className="section-subtitle">Boost your productivity with integrated widgets</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-left">
          <TodoManager />
        </div>
        <div className="dashboard-right">
          <Pomodoro />
          <div className="glass-panel" style={{ padding: '30px', minHeight: '150px', marginTop: '24px' }}>
            <h3>GitHub Stats Shell</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
