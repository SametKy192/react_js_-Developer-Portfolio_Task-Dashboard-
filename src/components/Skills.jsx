import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';

/**
 * Skills Bileşeni - Yetenekler Sayfası.
 * Uzmanlık alanlarını kategorize ederek listeler ve sayfa yüklendiğinde dikey olarak 
 * %0'dan hedef seviyeye animasyonla dolan ilerleme çubukları (progress bar) gösterir.
 */
export default function Skills() {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz
  const [animate, setAnimate] = useState(false); // İlerleme çubuğu dolum animasyonu durumu

  // Yetenek grupları verisi
  const skillsData = [
    {
      category: t.skillsCategories.frontend,
      items: [
        { name: 'React / Next.js', level: 90 },
        { name: 'JavaScript (ES6+)', level: 95 },
        { name: 'HTML5 & Vanilla CSS', level: 90 },
        { name: 'TypeScript', level: 85 }
      ]
    },
    {
      category: t.skillsCategories.backend,
      items: [
        { name: 'Node.js / Express', level: 85 },
        { name: 'REST APIs & GraphQL', level: 88 },
        { name: 'PostgreSQL & MongoDB', level: 80 },
        { name: 'Redis Caching', level: 70 }
      ]
    },
    {
      category: t.skillsCategories.devops,
      items: [
        { name: 'Git & Git Workflows', level: 92 },
        { name: 'Docker Containers', level: 75 },
        { name: 'CI/CD & Github Actions', level: 78 },
        { name: 'AWS Services (S3, EC2)', level: 70 }
      ]
    }
  ];

  useEffect(() => {
    // Sayfa mount edildikten kısa süre sonra genişlik dolum animasyonunu tetikliyoruz
    const timer = setTimeout(() => setAnimate(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="skills-page">
      {/* Sayfa Başlığı */}
      <div className="section-header">
        <h2 className="section-title">{t.skillsTitle}</h2>
        <p className="section-subtitle">{t.skillsSubtitle}</p>
      </div>

      {/* Yetenek Grupları Izgarası */}
      <div className="skills-grid">
        {skillsData.map((group, idx) => (
          <div key={idx} className="skills-category-card glass-panel">
            <h3 className="skills-group-title">{group.category}</h3>
            
            <div className="skills-list">
              {group.items.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item">
                  {/* Bilgi Başlığı (% ve isim) */}
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  
                  {/* İlerleme Çubuğu */}
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{
                        // Animate durumu true olunca genişliği %'ye ulaştırır, CSS transition devreye girer
                        width: animate ? `${skill.level}%` : '0%',
                        transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
