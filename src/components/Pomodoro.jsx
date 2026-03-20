import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function Pomodoro() {
  const [mode, setMode] = useState('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef(null);

  const modeDurations = {
    work: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  };

  useEffect(() => {
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [mode]);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
  };

  return (
    <div className="pomodoro-widget glass-panel">
      <h3>Pomodoro Timer</h3>
      <div className="pomodoro-modes">
        {['work', 'short', 'long'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`pomodoro-mode-btn ${mode === m ? 'active' : ''}`}
          >
            {m === 'work' ? 'Focus' : m === 'short' ? 'Short Break' : 'Long Break'}
          </button>
        ))}
      </div>
      <div className="pomodoro-timer-display" style={{ fontSize: '48px', textAlign: 'center', margin: '24px 0', fontWeight: '700' }}>
        {formatTime(timeLeft)}
      </div>
      <div className="pomodoro-controls" style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button onClick={() => setIsActive(!isActive)} className="btn btn-primary btn-round">
          {isActive ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button onClick={handleReset} className="btn btn-secondary btn-round">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
