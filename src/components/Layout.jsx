import React from 'react';
import Navbar from './Navbar';
import { useNavigation } from '../context/NavigationContext';

/**
 * Layout Bileşeni - Sayfa genelindeki temel düzeni ve şablonu belirler.
 * Navbar'ı sabit tutar, gelen sayfaları (.main-content) sarmalar ve footer ekler.
 */
export default function Layout({ children, theme, toggleTheme }) {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz

  return (
    <div className="app-container" data-theme={theme}>
      {/* Üst navigasyon barı */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      {/* Aktif sayfanın içeriği */}
      <main className="main-content">
        {children}
      </main>
      
      {/* Sayfa alt bilgisi (Footer) */}
      <footer className="footer">
        <p>{t.footerText}</p>
      </footer>
    </div>
  );
}
