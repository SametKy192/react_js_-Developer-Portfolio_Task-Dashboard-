import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { db } from '../services/db';

/**
 * Pomodoro Bileşeni - Pomodoro Odaklanma Sayacı.
 * Odaklanma, kısa mola ve uzun mola modlarını destekleyen, 
 * dairesel SVG ilerleme çemberine sahip ve sürenin bittiğini Web Audio API 
 * ile bipleme sesiyle bildiren etkileşimli bir sayaç.
 */
export default function Pomodoro() {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz
  const [mode, setMode] = useState('work'); // Aktif mod ('work', 'short', 'long')
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Kalan süre (saniye)
  const [isActive, setIsActive] = useState(false); // Sayacın aktiflik (çalışma) durumu
  const [soundEnabled, setSoundEnabled] = useState(true); // Bitim sesi açık/kapalı durumu
  const timerRef = useRef(null); // Sayaç aralığını tutan referans

  // Mod süreleri (dakika * 60 saniye)
  const modeDurations = {
    work: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  };

  // İlerleme çemberi hesaplamaları
  const totalSeconds = modeDurations[mode];
  const progress = (timeLeft / totalSeconds) * 100;
  const strokeDashoffset = 283 - (283 * progress) / 100; // SVG çizgi ötelenmesi

  useEffect(() => {
    // Ses açık/kapalı tercihini LocalStorage'dan yüklüyoruz
    setSoundEnabled(db.get('sound_enabled', true));
  }, []);

  useEffect(() => {
    // Mod değiştiğinde süreyi yeniler ve sayacı durdurur
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [mode]);

  useEffect(() => {
    // Sayaç aktifken her 1 saniyede kalan süreyi 1 eksiltir
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Süre dolduğunda sayacı temizle ve durdur
            clearInterval(timerRef.current);
            setIsActive(false);
            if (soundEnabled) {
              playAlertSound(); // Ses açık ise bildirim tonu çal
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

  // Web Audio API kullanarak harici bir ses dosyasına gerek duymadan bildirim tonu (Sinüs dalgası) çalan fonksiyon
  const playAlertSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); // 880Hz (La / A5 notası)
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime); // Ses seviyesini kontrol eder
      
      oscillator.start();
      setTimeout(() => oscillator.stop(), 500); // 0.5 saniye sonra sesi durdurur
    } catch (e) {
      console.warn('Web Audio ses çalma başarısız oldu', e);
    }
  };

  // Saniyeyi GG:SS (Dakika:Saniye) formatına çeviren yardımcı fonksiyon
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Sayacı sıfırlayan fonksiyon
  const handleReset = () => {
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
  };

  // Ses kapat/aç tercihini değiştiren fonksiyon
  const toggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    db.set('sound_enabled', newVal);
  };

  return (
    <div className="pomodoro-widget glass-panel">
      {/* Kart Başlığı ve Ses Ayarı */}
      <div className="widget-header">
        <h3>{t.pomodoroTitle}</h3>
        <button onClick={toggleSound} className="sound-toggle-btn" title="Ses Bildirimi">
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>
      
      {/* Mod Seçim Butonları */}
      <div className="pomodoro-modes">
        {[
          { id: 'work', label: t.pomodoroFocus },
          { id: 'short', label: t.pomodoroBreak },
          { id: 'long', label: t.pomodoroLongBreak }
        ].map(m => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`pomodoro-mode-btn ${mode === m.id ? 'active' : ''}`}
          >
            {m.label}
          </button>
        ))}
      </div>
      
      {/* İlerleme Çemberi & Dijital Süre */}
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

      {/* Kontrol Butonları (Başlat/Durdur, Sıfırla) */}
      <div className="pomodoro-controls">
        <button onClick={() => setIsActive(!isActive)} className="btn btn-primary btn-round" title="Başlat/Duraklat">
          {isActive ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button onClick={handleReset} className="btn btn-secondary btn-round" title="Sıfırla">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
