import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../utils/translations';

// Gezinti ve Dil ayarlarını paylaşmak için React Context oluşturuyoruz
const NavigationContext = createContext();

/**
 * NavigationProvider - Uygulama genelinde sayfa geçişleri, dil yönetimi ve 
 * yerelleştirme (T/E) desteğini sağlayan kapsayıcı bileşen.
 */
export function NavigationProvider({ children }) {
  // Sayfa durum bilgisi (home, about, projects, skills, contact, dashboard)
  const [currentPage, setCurrentPage] = useState('home');
  
  // Dil durum bilgisi (Varsayılan olarak 'tr' ayarlanır, LocalStorage'da varsa oradan okunur)
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('devsuite_language');
    return saved === 'en' || saved === 'tr' ? saved : 'tr';
  });

  // Dil her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('devsuite_language', language);
  }, [language]);

  // Sayfalar arası geçişi sağlayan ve ekranı en üste kaydıran yardımcı fonksiyon
  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Aktif dilin çeviri sözlüğünü seçiyoruz
  const t = translations[language] || translations.en;

  return (
    <NavigationContext.Provider value={{ currentPage, navigateTo, language, setLanguage, t }}>
      {children}
    </NavigationContext.Provider>
  );
}

/**
 * useNavigation - Gezinti ve dil bağlamına (context) kolay erişim sağlayan özel React hook'u.
 */
export function useNavigation() {
  return useContext(NavigationContext);
}
