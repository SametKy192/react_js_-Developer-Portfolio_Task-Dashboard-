import React from 'react';
import TodoManager from './TodoManager';

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="section-header">
        <h2 className="section-title">Developer Dashboard</h2>
        <p className="section-subtitle">Boost your productivity with integrated widgets</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-left col-span-2">
          <TodoManager />
        </div>
        <div className="dashboard-right">
          <div className="glass-panel" style={{ padding: '30px', minHeight: '150px', marginBottom: '24px' }}>
            <h3>Pomodoro Timer Shell</h3>
          </div>
          <div className="glass-panel" style={{ padding: '30px', minHeight: '150px' }}>
            <h3>GitHub Stats Shell</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
