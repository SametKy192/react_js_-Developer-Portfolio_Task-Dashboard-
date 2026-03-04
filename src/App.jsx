import React, { useState } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import Layout from './components/Layout';

function AppContent() {
  const { currentPage } = useNavigation();
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div style={{ padding: '40px 0', textAlign: 'center' }}>
        <h1>Active Section: {currentPage.toUpperCase()}</h1>
      </div>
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
