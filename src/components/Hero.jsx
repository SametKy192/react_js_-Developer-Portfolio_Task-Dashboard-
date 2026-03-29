import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { ArrowRight, Terminal } from 'lucide-react';

/**
 * Hero Bileşeni - Giriş/Karşılama Ekranı.
 * Ziyaretçiyi karşılayan büyük bir başlık, dinamik klavye yazma efekti (typewriter) 
 * ve temel yönlendirme butonları içerir.
 */
export default function Hero() {
  const { navigateTo, t } = useNavigation(); // Çevirileri ve sayfa geçiş aracını çekiyoruz
  const [typedText, setTypedText] = useState(''); // Ekrana yazdırılan güncel metin
  const [roleIndex, setRoleIndex] = useState(0); // Yazdırılan unvan sırası (index)
  const [charIndex, setCharIndex] = useState(0); // Unvandaki harf sırası (index)
  const [isDeleting, setIsDeleting] = useState(false); // Yazı silme modunda mı?

  // Çeviri sözlüğündeki roller listesini alıyoruz
  const roles = t.roles || ['Full-Stack Developer', 'UI/UX Enthusiast', 'Productivity Builder'];

  useEffect(() => {
    // Aktif rol metni
    const currentRole = roles[roleIndex];
    // Silme modunda yazma moduna göre daha hızlı silinmesini sağlıyoruz
    let typingSpeed = isDeleting ? 30 : 80;

    // Yazma tamamlandığında bekletme süresi ekleyip silme moduna geçiyoruz
    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Kelime sonundaki duraksama süresi (2 saniye)
      setIsDeleting(true);
    } 
    // Silme tamamlandığında bir sonraki kelimeye geçiyoruz
    else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length); // Sıradaki unvan
      typingSpeed = 500; // Başlangıç öncesi duraksama
    }

    // Harf harf ekleme veya silme işlemini yürüten zamanlayıcı
    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? currentRole.substring(0, charIndex - 1)
          : currentRole.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, typingSpeed);

    return () => clearTimeout(timer); // Bileşen kapandığında zamanlayıcıyı temizle
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <section className="hero-section">
      {/* Üst Karşılama Rozeti */}
      <div className="hero-badge">
        <Terminal size={14} />
        <span>{t.welcomeBadge}</span>
      </div>
      
      {/* Dinamik Daktilo Başlığı */}
      <h1 className="hero-title">
        {t.heroGreeting} <br />
        <span className="gradient-text">{typedText}</span>
        <span className="typing-cursor">|</span>
      </h1>
      
      {/* Alt Açıklama Metni */}
      <p className="hero-subtitle">
        {t.heroSubtitle}
      </p>
      
      {/* Harekete Geçirici Butonlar (Call-to-Action) */}
      <div className="hero-actions">
        <button onClick={() => navigateTo('projects')} className="btn btn-primary">
          <span>{t.btnExplore}</span>
          <ArrowRight size={16} />
        </button>
        <button onClick={() => navigateTo('dashboard')} className="btn btn-secondary">
          {t.btnGoDashboard}
        </button>
      </div>
    </section>
  );
}
