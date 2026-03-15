import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Toast from './Toast';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setToast({ message: 'Message sent successfully! I will reply soon.', type: 'success' });
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="contact-page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Feel free to message me or reach out on socials</p>
      </div>
      <div className="contact-grid">
        <div className="contact-info glass-panel">
          <h3>Contact Details</h3>
          <div className="info-items">
            <div className="info-item">
              <Mail className="info-icon" size={20} />
              <div>
                <h4>Email</h4>
                <p>developer@example.com</p>
              </div>
            </div>
            <div className="info-item">
              <Phone className="info-icon" size={20} />
              <div>
                <h4>Phone</h4>
                <p>+90 (555) 123 45 67</p>
              </div>
            </div>
            <div className="info-item">
              <MapPin className="info-icon" size={20} />
              <div>
                <h4>Location</h4>
                <p>Istanbul, Turkey</p>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form glass-panel" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className={errors.name ? 'error-input' : ''}
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Your Email"
              className={errors.email ? 'error-input' : ''}
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write your message here..."
              className={errors.message ? 'error-input' : ''}
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: '' });
              }}
            />
            {errors.message && <span className="error-text">{errors.message}</span>}
          </div>
          <button type="submit" className="btn btn-primary btn-submit">
            <span>Send Message</span>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
