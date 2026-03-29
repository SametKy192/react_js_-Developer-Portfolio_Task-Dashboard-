import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';

/**
 * Projects Bileşeni - Proje Vitrini Sayfası.
 * Geliştirilen projeleri listeler ve kategorilere (Frontend, Backend, Fullstack vb.) göre dinamik filtreleme sunar.
 */
export default function Projects() {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz
  const [activeFilter, setActiveFilter] = useState('All'); // Aktif filtre kategorisi durumu

  // Filtre butonlarının listesi (Kimlik ve Çevirileriyle birlikte)
  const filters = [
    { id: 'All', label: t.todoAll },
    { id: 'Frontend', label: 'Frontend' },
    { id: 'Backend', label: 'Backend' },
    { id: 'Fullstack', label: 'Fullstack' },
    { id: 'Mobile', label: 'Mobile' }
  ];

  // Aktif dilin proje listesini çekiyoruz
  const projectsList = t.projectsData || [];

  // Seçilen filtreye göre projeleri filtreleyen fonksiyon
  const filteredProjects = activeFilter === 'All'
    ? projectsList
    : projectsList.filter(p => p.category === activeFilter);

  return (
    <div className="projects-page">
      {/* Sayfa Başlığı */}
      <div className="section-header">
        <h2 className="section-title">{t.projectsTitle}</h2>
        <p className="section-subtitle">{t.projectsSubtitle}</p>
      </div>

      {/* Kategori Filtre Butonları */}
      <div className="filters-container">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Proje Kartları Izgarası (Grid) */}
      <div className="projects-grid">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="project-card glass-panel">
            {/* Üst Kısım: İkon ve Harici Bağlantı Linkleri */}
            <div className="project-header">
              <FolderGit2 className="project-icon" size={24} />
              <div className="project-links">
                {/* Fallback olarak demo/github linkleri varsayılan olarak eklendi */}
                <a href="https://github.com/SametKy192" target="_blank" rel="noopener noreferrer" className="project-link" title="GitHub">
                  <Github size={18} />
                </a>
                <a href="#" className="project-link" title="Live Demo">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
            
            {/* Orta Kısım: Kategori, Başlık ve Açıklama */}
            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>
            </div>
            
            {/* Alt Kısım: Projede Kullanılan Teknoloji Etiketleri */}
            <div className="project-footer">
              <div className="project-tags">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
