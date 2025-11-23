import React, { useState } from 'react';
import Navbar from '../../components/navbar/navbar.jsx';
import './home.css';

const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState('Sushi');

  const categories = [
    { name: 'Pizza', icon: '🍕' },
    { name: 'Burger', icon: '🍔' },
    { name: 'BBQ', icon: '🍖' },
    { name: 'Sushi', icon: '🍣' },
    { name: 'Vegan', icon: '🥦' },
    { name: 'Desserts', icon: '🧁' },
  ];

  const restaurants = [
    {
      id: 1,
      name: 'Royal Sushi House',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
      deliveryTime: '30-40 min',
      minSum: '$32 min sum',
      tags: [{ name: 'Sushi', icon: '🍣' }],
      featured: true,
      cartCount: 0,
    },
    {
      id: 2,
      name: 'Burgers & Pizza',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
      deliveryTime: '40-60 min',
      minSum: '$24 min sum',
      tags: [{ name: 'Burger', icon: '🍔' }, { name: 'Pizza', icon: '🍕' }],
      featured: true,
      cartCount: 2,
    },
    {
      id: 3,
      name: 'Ninja sushi',
      image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop',
      deliveryTime: '20-40 min',
      minSum: '$40 min sum',
      tags: [{ name: 'Sushi', icon: '🍣' }],
      featured: false,
      cartCount: 0,
    },
    {
      id: 4,
      name: 'Sushi Master',
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop',
      deliveryTime: '25-35 min',
      minSum: '$28 min sum',
      tags: [{ name: 'Sushi', icon: '🍣' }],
      featured: false,
      cartCount: 0,
    },
    {
      id: 5,
      name: 'Japanese Kitchen',
      image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&h=300&fit=crop',
      deliveryTime: '35-50 min',
      minSum: '$35 min sum',
      tags: [{ name: 'Sushi', icon: '🍣' }],
      featured: false,
      cartCount: 0,
    },
    {
      id: 6,
      name: 'Ramen House',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
      deliveryTime: '30-45 min',
      minSum: '$22 min sum',
      tags: [{ name: 'Sushi', icon: '🍣' }],
      featured: false,
      cartCount: 0,
    },
  ];

  return (
    <div className="home-page">
      <Navbar />

      {/* Main Content */}
      <main className="main-content">
        {/* Promo Section */}
        <section className="promo-section">
          <div className="promo-card dessert">
            <div className="promo-content">
              <h3 className="promo-title">All deserts</h3>
              <div className="promo-discount">20% OFF</div>
              <span className="promo-source">Deserty</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1587668178277-295251f900ce?w=300&h=250&fit=crop"
              alt="Cupcake"
              className="promo-image"
            />
          </div>
          <div className="promo-card burger">
            <div className="promo-content">
              <h3 className="promo-title">Big Burgers</h3>
              <div className="promo-discount">50% OFF</div>
              <span className="promo-source">Fooddies</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=250&fit=crop"
              alt="Burger"
              className="promo-image"
            />
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <div className="categories-scroll">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`category-btn ${activeCategory === category.name ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.name)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Nearby Restaurants Section */}
        <section className="restaurants-section">
          <h2 className="section-title">Nearby restaurants</h2>
          <div className="restaurants-grid">
            {restaurants.map((restaurant) => (
              <div key={restaurant.id} className="restaurant-card">
                <div className="restaurant-image-wrapper">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="restaurant-image"
                  />
                  {restaurant.featured && (
                    <span className="featured-badge">FEATURED</span>
                  )}
                </div>
                <div className="restaurant-info">
                  <div className="restaurant-header">
                    <h3 className="restaurant-name">{restaurant.name}</h3>
                    <button className="favorite-btn">
                      <span className="heart-icon">♡</span>
                      {restaurant.cartCount > 0 && (
                        <span className="cart-badge">{restaurant.cartCount}</span>
                      )}
                    </button>
                  </div>
                  <div className="restaurant-meta">
                    <span className="meta-text">
                      <span className="meta-icon">🕐</span>
                      {restaurant.deliveryTime}
                    </span>
                    <span className="meta-divider">•</span>
                    <span className="meta-text">{restaurant.minSum}</span>
                  </div>
                  <div className="restaurant-tags">
                    {restaurant.tags.map((tag, index) => (
                      <span key={index} className="tag">
                        <span className="tag-icon">{tag.icon}</span>
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;