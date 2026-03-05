import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
  const { navigateTo } = useNavigation();

  return (
    <section className="hero-section">
      <div className="hero-badge">
        <Terminal size={14} />
        <span>Welcome to my development space</span>
      </div>
      <h1 className="hero-title">
        Building Premium Digital <span className="gradient-text">Experiences</span>
      </h1>
      <p className="hero-subtitle">
        I am a Full-Stack Software Developer specializing in creating high-performance web applications, beautiful UI/UX components, and integrated productivity systems.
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
