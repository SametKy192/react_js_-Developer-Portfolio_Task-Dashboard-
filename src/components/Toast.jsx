import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

/**
 * Toast Bileşeni - Geçici ekran bildirim kutusu (Snackbar).
 * Gönderim işlemi tamamlandığında sağ altta belirir, 4 saniye sonra otomatik olarak kapanır.
 */
export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    // 4 saniye (4000ms) sonunda bildirim kapatma tetikleyicisi
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    
    return () => clearTimeout(timer); // Bellek sızıntısını önlemek için zamanlayıcıyı temizle
  }, [onClose]);

  return (
    <div className={`toast toast-${type}`}>
      {/* Durum ikonları (Başarılı / Hatalı) */}
      {type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
      
      {/* Bildirim Metni */}
      <span className="toast-message">{message}</span>
      
      {/* Kapat Butonu */}
      <button className="toast-close" onClick={onClose} title="Kapat">
        <X size={14} />
      </button>
    </div>
  );
}
