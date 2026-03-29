import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Sun, Moon, Code, User, Briefcase, Cpu, Mail, CheckSquare, Menu, X, Globe } from 'lucide-react';

/**
 * Navbar Bileşeni - Sayfa üstündeki gezinti çubuğunu temsil eder.
 * Masaüstü menüsünü, mobil hamburger çekmecesini, tema değiştiriciyi ve dil seçiciyi barındırır.
 */
export default function Navbar({ theme, toggleTheme }) {
  // Gezinti bağlamından sayfa yönlendirme, aktif sayfa, dil durumu ve çeviri fonksiyonunu alıyoruz
  const { currentPage, navigateTo, language, setLanguage, t } = useNavigation();
  const [menuOpen, setMenuOpen] = useState(false); // Mobil menü açık/kapalı durumu

  // Menü elemanları listesi (İkonlar ve Çeviri anahtarlarıyla birlikte)
  const navItems = [
    { id: 'home', label: t.navHome, icon: Cpu },
    { id: 'about', label: t.navAbout, icon: User },
    { id: 'projects', label: t.navProjects, icon: Briefcase },
    { id: 'skills', label: t.navSkills, icon: Code },
    { id: 'contact', label: t.navContact, icon: Mail },
    { id: 'dashboard', label: t.navDashboard, icon: CheckSquare },
  ];

  // Gezinti linkine tıklandığında tetiklenen fonksiyon
  const handleNavClick = (id) => {
    navigateTo(id);
    setMenuOpen(false); // Mobil menü açıksa kapat
  };

  // Aktif dili Türkçe <-> İngilizce arasında değiştirir
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  return (
    <>
      <nav className="navbar glass-panel">
        {/* Logo Alanı */}
        <div className="navbar-logo" onClick={() => handleNavClick('home')}>
          <Code className="logo-icon" size={24} />
          <span>DevSuite</span>
        </div>
        
        {/* Masaüstü Gezinti Menüsü */}
        <div className="navbar-links desktop-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
          
          {/* Dil Değiştirici Buton (Masaüstü) */}
          <button onClick={toggleLanguage} className="lang-toggle-btn" title="Dili Değiştir / Switch Language">
            <Globe size={16} />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Tema Değiştirici Buton */}
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobil Kontroller ve Hamburger Butonu */}
        <div className="mobile-toggle-container">
          <button onClick={toggleLanguage} className="lang-toggle-btn mobile-lang">
            <span>{language.toUpperCase()}</span>
          </button>
          <button onClick={toggleTheme} className="theme-toggle mobile-theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobil Açılır Menü Çekmecesi (Drawer) */}
      <div className={`mobile-drawer glass-panel ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
