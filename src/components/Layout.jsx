import React from 'react';
import Navbar from './Navbar';

export default function Layout({ children, theme, toggleTheme }) {
  return (
    <div className="app-container" data-theme={theme}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>© 2026 DevSuite. All rights reserved.</p>
      </footer>
    </div>
  );
}
