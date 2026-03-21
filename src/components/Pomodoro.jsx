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
    setSoundEnabled(db.get('sound_enabled', true));
  }, []);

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
            if (soundEnabled) {
              playAlertSound();
            }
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
  }, [isActive, soundEnabled]);

  const playAlertSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      oscillator.start();
      setTimeout(() => oscillator.stop(), 500);
    } catch (e) {
      console.log('Audio error', e);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
  };

  const toggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    db.set('sound_enabled', newVal);
  };

  return (
    <div className="pomodoro-widget glass-panel">
      <div className="widget-header">
        <h3>Pomodoro</h3>
        <button onClick={toggleSound} className="sound-toggle-btn">
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>
      <div className="pomodoro-modes">
        {['work', 'short', 'long'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`pomodoro-mode-btn ${mode === m ? 'active' : ''}`}
          >
            {m === 'work' ? 'Focus' : m === 'short' ? 'Break' : 'Long Break'}
          </button>
        ))}
      </div>
      
      <div className="pomodoro-ring-container">
        <svg className="pomodoro-ring" width="120" height="120" viewBox="0 0 100 100">
          <circle className="pomodoro-ring-bg" cx="50" cy="50" r="45" />
          <circle
            className="pomodoro-ring-progress"
            cx="50"
            cy="50"
            r="45"
            strokeDasharray="283"
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="pomodoro-timer-display">
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="pomodoro-controls">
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

// styled overlay
