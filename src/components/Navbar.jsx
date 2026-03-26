import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Sun, Moon, Code, User, Briefcase, Cpu, Mail, CheckSquare, Menu, X } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  const { currentPage, navigateTo } = useNavigation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Cpu },
    { id: 'about', label: 'About', icon: User },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'contact', label: 'Contact', icon: Mail },
    { id: 'dashboard', label: 'Dashboard', icon: CheckSquare },
  ];

  return (
    <>
      <nav className="navbar glass-panel">
        <div className="navbar-logo" onClick={() => navigateTo('home')}>
          <Code className="logo-icon" size={24} />
          <span>DevSuite</span>
        </div>
        
        <div className="navbar-links desktop-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={"nav-link " + (currentPage === item.id ? 'active' : '')}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="mobile-toggle-container">
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </>
  );
}
