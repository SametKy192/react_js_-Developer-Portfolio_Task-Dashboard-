import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { db } from '../services/db';

export default function Pomodoro() {
  const [mode, setMode] = useState('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const timerRef = useRef(null);

  const modeDurations = {
    work: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  };

  const totalSeconds = modeDurations[mode];
  const progress = (timeLeft / totalSeconds) * 100;
  const strokeDashoffset = 283 - (283 * progress) / 100;

  useEffect(() => {
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
  }, [mode]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pomodoro-widget glass-panel">
      <h3>Pomodoro</h3>
      <div className="pomodoro-ring-container" style={{ position: 'relative', width: '120px', height: '120px', margin: '24px auto', display: 'flex', alignItems: 'center', justifycontent: 'center' }}>
        <svg width="120" height="120" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary)" strokeWidth="6" strokeDasharray="283" strokeDashoffset={strokeDashoffset} />
        </svg>
        <div className="pomodoro-timer-display" style={{ zIndex: 10 }}>
          {formatTime(timeLeft)}
        </div>
      </div>
    </div>
  );
}
