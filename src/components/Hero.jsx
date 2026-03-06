import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
  const { navigateTo } = useNavigation();
  const [typedText, setTypedText] = useState('');
  const roles = ['Full-Stack Developer', 'UI/UX Enthusiast', 'Productivity Builder'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000;
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 500;
    }

    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? currentRole.substring(0, charIndex - 1)
          : currentRole.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="hero-section">
      <div className="hero-badge">
        <Terminal size={14} />
        <span>Welcome to my development space</span>
      </div>
      <h1 className="hero-title">
        Hi, I'm a <br />
        <span className="gradient-text">{typedText}</span>
        <span className="typing-cursor">|</span>
      </h1>
      <p className="hero-subtitle">
        I build high-performance web applications, focus on pixel-perfect details, and construct interactive developer productivity suites.
      </p>
      <div className="hero-actions">
        <button onClick={() => navigateTo('projects')} className="btn btn-primary">
          <span>Explore Projects</span>
          <ArrowRight size={16} />
        </button>
        <button onClick={() => navigateTo('dashboard')} className="btn btn-secondary">
          Go to Dashboard
        </button>
      </div>
    </section>
  );
}
