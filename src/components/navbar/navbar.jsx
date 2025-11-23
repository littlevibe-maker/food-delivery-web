import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/settings');
  };

  const handleLogoClick = () => {
    navigate('/home');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo - Make it clickable */}
        <div className="navbar-logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <span className="logo-food">Food</span>
          <span className="logo-delivery">delivery</span>
        </div>

        {/* Search Bar */}
        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <svg
            className="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <a href="#restaurants" className="nav-link">Restaurants</a>
          <a href="#deals" className="nav-link">Deals</a>
          <a href="#orders" className="nav-link">My orders</a>
        </div>

        {/* Cart Icon */}
        <div className="navbar-cart">
          <div className="cart-icon-wrapper">
            <svg
              className="cart-icon"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <polyline points="3,5 12,13 21,5" />
            </svg>
            <span className="cart-badge">4</span>
          </div>
        </div>

        {/* User Avatar - Make it clickable */}
        <div className="navbar-avatar" onClick={handleProfileClick} style={{cursor: 'pointer'}}>
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
            alt="User avatar"
            className="avatar-image"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;