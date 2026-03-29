import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Github, Flame, BookOpen, Star } from 'lucide-react';

/**
 * GithubStats Bileşeni - GitHub Aktivite Widget'ı.
 * Geliştiricinin toplam commit, yıldız ve çalışma serisi (streak) verilerini gösterir.
 * Ayrıca yapay aktivite seviyeleri taşıyan 70 hücreli bir katkı takvimi (heat map grid) simüle eder.
 */
export default function GithubStats() {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz

  // Simüle edilen GitHub verileri (Mart 2026 commit kampanya dönemini temsil eder)
  const stats = {
    username: 'SametKy192',
    totalCommits: 284,
    stars: 42,
    streak: 29
  };

  // Aktivite grafik hücreleri dizisini oluşturuyoruz (70 gün - 10 hafta)
  const gridCells = Array.from({ length: 70 }, (_, i) => {
    let val = 0;
    // Ortadaki bloklara daha yoğun aktivite seviyeleri atayarak gerçekçi bir görünüm simüle ediyoruz
    if (i > 15 && i < 55) val = Math.floor(Math.random() * 4); // 0-3 arası rastgele seviye
    else if (i % 6 === 0) val = Math.floor(Math.random() * 3);
    return val;
  });

  return (
    <div className="github-widget glass-panel">
      {/* Widget Üst Bilgisi */}
      <div className="widget-header">
        <div className="github-user-info">
          <Github size={18} />
          <span>{t.githubTitle}</span>
        </div>
        <span className="github-username">@{stats.username}</span>
      </div>

      {/* İstatistik Rozetleri Izgarası (Grid) */}
      <div className="github-stats-grid">
        {/* Seri (Streak) Kartı */}
        <div className="github-stat-card">
          <Flame size={16} className="stat-icon-streak" />
          <div className="stat-info">
            <span className="number">
              {stats.streak} {t.language === 'tr' ? 'Gün' : 'Days'}
            </span>
            <span className="label">{t.githubStreak}</span>
          </div>
        </div>
        
        {/* Commit Kartı */}
        <div className="github-stat-card">
          <BookOpen size={16} className="stat-icon-commits" />
          <div className="stat-info">
            <span className="number">{stats.totalCommits}</span>
            <span className="label">{t.githubCommits}</span>
          </div>
        </div>
        
        {/* Yıldız Kartı */}
        <div className="github-stat-card">
          <Star size={16} className="stat-icon-stars" />
          <div className="stat-info">
            <span className="number">{stats.stars}</span>
            <span className="label">{t.githubStars}</span>
          </div>
        </div>
      </div>

      {/* Düşük/Yüksek Yoğunluk Göstergeli Katkı Hücreleri */}
      <div className="github-contribution-section">
        <span className="contribution-title">{t.githubGridTitle}</span>
        <div className="contribution-graph">
          {gridCells.map((val, idx) => (
            <div key={idx} className={`contrib-cell level-${val}`} />
          ))}
        </div>
        
        {/* Lejant (Renklendirme Açıklaması) */}
        <div className="contribution-legend">
          <span>{t.githubLess}</span>
          <div className="contrib-cell level-0" />
          <div className="contrib-cell level-1" />
          <div className="contrib-cell level-2" />
          <div className="contrib-cell level-3" />
          <span>{t.githubMore}</span>
        </div>
      </div>
    </div>
  );
}
