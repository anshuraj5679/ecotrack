import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();

  const getBadgeClass = (badge) => {
    return badge.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/dashboard" className="navbar-brand">
          🌱 EcoTrack
        </Link>
        
        <ul className="navbar-nav">
          <li>
            <Link 
              to="/dashboard" 
              className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/input" 
              className={`nav-link ${location.pathname === '/input' ? 'active' : ''}`}
            >
              Add Entry
            </Link>
          </li>
          <li>
            <Link 
              to="/analytics" 
              className={`nav-link ${location.pathname === '/analytics' ? 'active' : ''}`}
            >
              Analytics
            </Link>
          </li>
          <li>
            <Link 
              to="/leaderboard" 
              className={`nav-link ${location.pathname === '/leaderboard' ? 'active' : ''}`}
            >
              Leaderboard
            </Link>
          </li>
        </ul>

        <div className="user-info">
          <span>Hi, {user.name}!</span>
          <span className={`badge ${getBadgeClass(user.badge)}`}>
            {user.badge}
          </span>
          <span>Score: {user.ecoScore}</span>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;