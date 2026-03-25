import React, { useState } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Dashboard from './components/Dashboard';

function AppContent() {
  const { currentPage } = useNavigation();
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Hero />;
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'contact':
        return <Contact />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Hero />;
    }
  };

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}

// transition rules

// animation wired

// active states

// check animations

// tablet optimization

// tablet widgets
