import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/student', label: 'Student', emoji: '🎓' },
    { path: '/learning', label: 'Learning', emoji: '📚' },
    { path: '/internships', label: 'Internships', emoji: '💼' },
    { path: '/employment', label: 'Employment', emoji: '🚀' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🌟</span>
          Fynally
        </Link>
        
        <div className="nav-journey">
          {navItems.map((item, index) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-step ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="step-emoji">{item.emoji}</span>
              <span className="step-label">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
