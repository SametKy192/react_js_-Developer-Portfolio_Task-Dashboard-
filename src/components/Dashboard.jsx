import React, { useState, useEffect } from 'react';
import TodoManager from './TodoManager';
import Pomodoro from './Pomodoro';
import GithubStats from './GithubStats';
import { db } from '../services/db';
import { Settings, Save } from 'lucide-react';

export default function Dashboard() {
  const [userName, setUserName] = useState('Developer');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setUserName(db.get('username', 'Developer'));
  }, []);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    db.set('username', userName.trim() || 'Developer');
    setShowSettings(false);
  };

  return (
    <div className="dashboard-page">
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 className="section-title">Welcome back, {userName}</h2>
          <p className="section-subtitle">Boost your productivity with integrated widgets</p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)} className="btn btn-secondary btn-icon-only">
          <Settings size={18} />
        </button>
      </div>

      {showSettings && (
        <form onSubmit={handleSaveSettings} className="glass-panel dashboard-settings-panel">
          <h3>Dashboard Configuration</h3>
          <div className="form-group" style={{ marginTop: '16px' }}>
            <label>Customize Display Name</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                style={{ width: 'auto', flex: '1' }}
              />
              <button type="submit" className="btn btn-primary">
                <Save size={16} />
                <span>Save</span>
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-left">
          <TodoManager />
        </div>
        <div className="dashboard-right">
          <Pomodoro />
          <GithubStats />
        </div>
      </div>
    </div>
  );
}

// settings bound
