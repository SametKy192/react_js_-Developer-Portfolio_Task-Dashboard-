import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div className="contact-page">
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

        <form className="contact-form glass-panel">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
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

// styled layout
