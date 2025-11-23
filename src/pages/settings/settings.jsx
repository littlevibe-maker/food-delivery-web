import React, { useState } from 'react';
import Navbar from '../../components/navbar/navbar.jsx';
import './settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [formData, setFormData] = useState({
    firstName: 'Jane',
    lastName: 'Robertson',
    email: 'jane.robertson@example.com',
    phone: '(217) 555-0113'
  });
  const [notifications, setNotifications] = useState({
    newDeals: true,
    newRestaurants: true,
    orderStatuses: true,
    passwordChanges: true,
    specialOffers: true,
    newsletter: true
  });

  const menuItems = [
    { id: 'account', icon: 'person', label: 'Account', subtitle: 'Personal information' },
    { id: 'address', icon: 'location', label: 'Address', subtitle: 'Shippings addresses' },
    { id: 'payment', icon: 'card', label: 'Payment method', subtitle: 'Connected credit cards' },
    { id: 'security', icon: 'shield', label: 'Security', subtitle: 'Password, 2FA' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderIcon = (icon) => {
    switch (icon) {
      case 'person':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>
          </svg>
        );
      case 'location':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
        );
      case 'card':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="5" width="20" height="14" rx="2"/>
            <line x1="2" y1="10" x2="22" y2="10"/>
          </svg>
        );
      case 'shield':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L4 6v6c0 5.5 3.5 10 8 11 4.5-1 8-5.5 8-11V6l-8-4z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <>
    <Navbar/>
    <div className="settings-container">
      <div className="settings-sidebar">
        <h1 className="settings-title">Settings</h1>
        <nav className="settings-menu">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <div className={`menu-icon ${activeTab === item.id ? 'active' : ''}`}>
                {renderIcon(item.icon)}
              </div>
              <div className="menu-text">
                <span className="menu-label">{item.label}</span>
                <span className="menu-subtitle">{item.subtitle}</span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      <div className="settings-content">
        <h2 className="content-title">Account</h2>
        <div className="content-card">
          <h3 className="section-title">Personal information</h3>

          <div className="avatar-section">
            <span className="avatar-label">Avatar</span>
            <div className="avatar-row">
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face"
                alt="Avatar"
                className="avatar-image"
              />
              <button className="btn-change">Change</button>
              <button className="btn-remove">Remove</button>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="notifications-section">
            <h3 className="section-title">Email notifications</h3>
            <div className="notifications-grid">
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={notifications.newDeals}
                  onChange={() => handleNotificationChange('newDeals')}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">New deals</span>
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={notifications.passwordChanges}
                  onChange={() => handleNotificationChange('passwordChanges')}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">Password changes</span>
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={notifications.newRestaurants}
                  onChange={() => handleNotificationChange('newRestaurants')}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">New restaurants</span>
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={notifications.specialOffers}
                  onChange={() => handleNotificationChange('specialOffers')}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">Special offers</span>
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={notifications.orderStatuses}
                  onChange={() => handleNotificationChange('orderStatuses')}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">Order statuses</span>
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={notifications.newsletter}
                  onChange={() => handleNotificationChange('newsletter')}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">Newsletter</span>
              </label>
            </div>
          </div>

          <div className="actions-row">
            <button className="btn-logout">Log out</button>
            <div className="actions-right">
              <button className="btn-discard">Discard changes</button>
              <button className="btn-save">Save changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Settings;