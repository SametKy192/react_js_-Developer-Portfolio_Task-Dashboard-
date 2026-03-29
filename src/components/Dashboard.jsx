import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import TodoManager from './TodoManager';
import Pomodoro from './Pomodoro';
import GithubStats from './GithubStats';
import { db } from '../services/db';
import { Settings, Save } from 'lucide-react';

/**
 * Dashboard Bileşeni - Geliştirici Kontrol Paneli.
 * Görev Yöneticisi, Pomodoro ve GitHub İstatistik araçlarını bir araya getiren ana görünüm.
 * Ayrıca kullanıcı adının özelleştirilmesini sağlayan LocalStorage entegreli bir ayar paneli sunar.
 */
export default function Dashboard() {
  const { t } = useNavigation(); // Çeviri dosyasını bağlamdan alıyoruz
  const [userName, setUserName] = useState('Developer'); // Kullanıcı adı durumu
  const [showSettings, setShowSettings] = useState(false); // Ayarlar paneli görünürlük durumu

  useEffect(() => {
    // LocalStorage'dan kayıtlı kullanıcı adını okuyoruz, yoksa varsayılan değer atanır
    setUserName(db.get('username', 'Developer'));
  }, []);

  // Ayarları kaydeden fonksiyon
  const handleSaveSettings = (e) => {
    e.preventDefault();
    const cleanName = userName.trim() || 'Developer';
    setUserName(cleanName);
    db.set('username', cleanName); // LocalStorage'a kaydet
    setShowSettings(false); // Ayarlar panelini gizle
  };

  return (
    <div className="dashboard-page">
      {/* Üst Karşılama Başlığı ve Ayarlar Tetikleyici Butonu */}
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 className="section-title">{t.dbWelcome}, {userName}</h2>
          <p className="section-subtitle">{t.dbSubtitle}</p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)} className="btn btn-secondary btn-icon-only" title={t.settingsTitle}>
          <Settings size={18} />
        </button>
      </div>

      {/* Açılır Dashboard Ayarlar Formu */}
      {showSettings && (
        <form onSubmit={handleSaveSettings} className="glass-panel dashboard-settings-panel">
          <h3>{t.settingsTitle}</h3>
          
          <div className="form-group" style={{ marginTop: '16px' }}>
            <label>{t.labelCustomizeName}</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={t.placeholderCustomName}
                style={{ width: 'auto', flex: '1' }}
              />
              <button type="submit" className="btn btn-primary">
                <Save size={16} />
                <span>{t.btnSave}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Araç Kutuları Izgarası (Widgets Grid) */}
      <div className="dashboard-grid">
        {/* Sol Kolon: Görev Yöneticisi */}
        <div className="dashboard-left">
          <TodoManager />
        </div>
        
        {/* Sağ Kolon: Pomodoro & GitHub Widgetları */}
        <div className="dashboard-right">
          <Pomodoro />
          <GithubStats />
        </div>
      </div>
    </div>
  );
}
