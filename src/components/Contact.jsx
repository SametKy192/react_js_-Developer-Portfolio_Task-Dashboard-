import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Toast from './Toast';

/**
 * Contact Bileşeni - İletişim Sayfası.
 * Kullanıcının sosyal linklerini ve e-posta/telefon bilgilerini gösterir.
 * Ayrıca isim, e-posta formatı ve mesaj alanlarını doğrulayan (validation) bir form içerir.
 */
export default function Contact() {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz
  const [formData, setFormData] = useState({ name: '', email: '', message: '' }); // Form girdileri
  const [errors, setErrors] = useState({}); // Hata mesajları durumu
  const [toast, setToast] = useState(null); // Başarılı gönderim bildirimi

  // Form alanlarını doğrulayan (validation) fonksiyon
  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = t.errName;
    
    if (!formData.email.trim()) {
      errs.email = t.errEmailReq;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = t.errEmailVal;
    }
    
    if (!formData.message.trim()) errs.message = t.errMessage;
    
    setErrors(errs);
    return Object.keys(errs).length === 0; // Hata yoksa true döner
  };

  // Form gönderildiğinde tetiklenen fonksiyon
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Başarılı toast bildirimini göster
      setToast({ message: t.toastSuccess, type: 'success' });
      // Form alanlarını temizle
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="contact-page">
      {/* Toast Bildirim Kutusu */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* Sayfa Başlığı */}
      <div className="section-header">
        <h2 className="section-title">{t.contactTitle}</h2>
        <p className="section-subtitle">{t.contactSubtitle}</p>
      </div>
      
      <div className="contact-grid">
        {/* Sol Panel: İletişim Bilgileri */}
        <div className="contact-info glass-panel">
          <h3>{t.contactDetails}</h3>
          
          <div className="info-items">
            {/* E-posta Kartı */}
            <div className="info-item">
              <Mail className="info-icon" size={20} />
              <div>
                <h4>{t.contactEmail}</h4>
                <p>developer@example.com</p>
              </div>
            </div>
            
            {/* Telefon Kartı */}
            <div className="info-item">
              <Phone className="info-icon" size={20} />
              <div>
                <h4>{t.contactPhone}</h4>
                <p>+90 (555) 123 45 67</p>
              </div>
            </div>
            
            {/* Konum Kartı */}
            <div className="info-item">
              <MapPin className="info-icon" size={20} />
              <div>
                <h4>{t.contactLocation}</h4>
                <p>Istanbul, Turkey</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ Panel: İletişim Formu */}
        <form className="contact-form glass-panel" onSubmit={handleSubmit}>
          {/* Ad Soyad Girişi */}
          <div className="form-group">
            <label htmlFor="name">{t.labelName}</label>
            <input
              type="text"
              id="name"
              placeholder={t.placeholderName}
              className={errors.name ? 'error-input' : ''}
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: '' }); // Hata varsa temizle
              }}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          
          {/* E-posta Girişi */}
          <div className="form-group">
            <label htmlFor="email">{t.labelEmail}</label>
            <input
              type="email"
              id="email"
              placeholder={t.placeholderEmail}
              className={errors.email ? 'error-input' : ''}
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: '' }); // Hata varsa temizle
              }}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
          
          {/* Mesaj Alanı */}
          <div className="form-group">
            <label htmlFor="message">{t.labelMessage}</label>
            <textarea
              id="message"
              rows="5"
              placeholder={t.placeholderMessage}
              className={errors.message ? 'error-input' : ''}
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: '' }); // Hata varsa temizle
              }}
            />
            {errors.message && <span className="error-text">{errors.message}</span>}
          </div>
          
          {/* Gönder Butonu */}
          <button type="submit" className="btn btn-primary btn-submit">
            <span>{t.btnSend}</span>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
