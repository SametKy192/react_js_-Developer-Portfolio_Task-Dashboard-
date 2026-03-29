import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Briefcase, Award, GraduationCap } from 'lucide-react';

/**
 * About Bileşeni - Hakkımda Sayfası.
 * Kişisel biyografi detaylarını, istatistikleri ve kariyer/eğitim geçmişini içeren dikey bir zaman tünelini gösterir.
 */
export default function About() {
  const { t } = useNavigation(); // Çeviri dosyasını bağlamdan alıyoruz

  // Zaman tüneli ikonlarını sırasıyla eşleştiriyoruz
  const icons = [Briefcase, Briefcase, Award, GraduationCap];

  return (
    <div className="about-page">
      {/* Sayfa Başlığı */}
      <div className="section-header">
        <h2 className="section-title">{t.aboutTitle}</h2>
        <p className="section-subtitle">{t.aboutSubtitle}</p>
      </div>
      
      <div className="about-grid">
        {/* Sol Kolon: Biyografi ve İstatistik Kartları */}
        <div className="about-bio">
          <h3>{t.bioTitle}</h3>
          <p>{t.bioP1}</p>
          <p>{t.bioP2}</p>
          
          <div className="about-stats">
            <div className="stat-card glass-panel">
              <span className="stat-number">5+</span>
              <span className="stat-label">{t.statYears}</span>
            </div>
            <div className="stat-card glass-panel">
              <span className="stat-number">30+</span>
              <span className="stat-label">{t.statProjects}</span>
            </div>
          </div>
        </div>

        {/* Sağ Kolon: Dikey Zaman Tüneli (Timeline) */}
        <div className="about-timeline">
          <h3>{t.timelineTitle}</h3>
          <div className="timeline-container">
            {t.timelineData.map((item, idx) => {
              // İkonu listeden sırasına göre alıyoruz (hata payına karşı fallback olarak Briefcase tanımlı)
              const Icon = icons[idx] || Briefcase;
              return (
                <div key={idx} className="timeline-item">
                  <div className="timeline-icon">
                    <Icon size={16} />
                  </div>
                  <div className="timeline-content">
                    <span className="timeline-date">{item.year}</span>
                    <h4 className="timeline-title">{item.title}</h4>
                    <span className="timeline-company">{item.company}</span>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
