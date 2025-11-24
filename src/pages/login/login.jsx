import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const navigate = useNavigate();

  const slides = [
  {
    title: "Leave reviews for all meals",
    description: "Share your dining experience with others. Your feedback helps us improve and helps fellow food lovers make better choices.",
    rating: 4.2,
    totalReviews: 3,
    reviews: [
      {
        name: "Sarah Johnson",
        date: "2 weeks ago",
        rating: 5,
        text: "The food was absolutely delicious! Fresh ingredients and perfect seasoning. Will definitely order again soon.",
        likes: 14,
        comments: 4
      },
    ],
    foodItems: [
      {
        name: "Sushi Roll Set",
        description: "Fresh salmon and avocado rolls served with soy sauce and wasabi. Perfect for sharing.",
        price: 22.56,
        image: "🍱"
      },
    ]
  },
  {
    title: "Fresh ingredients daily",
    description: "We source the finest ingredients to ensure every meal is perfect. Quality is our top priority.",
    rating: 4.8,
    totalReviews: 5,
    reviews: [
      {
        name: "Emily Wilson",
        date: "5 days ago",
        rating: 5,
        text: "Amazing quality and taste! The ingredients are always fresh and the delivery is super fast.",
        likes: 22,
        comments: 7
      }
    ],
    foodItems: [
      {
        name: "Premium Sushi Platter",
        description: "Premium selection of fresh sushi with tuna, salmon, and vegetable rolls. Served with wasabi and ginger.",
        price: 34.99,
        image: "🍱"
      }
    ]
  },
  {
    title: "Fast delivery guaranteed",
    description: "Your food arrives hot and fresh. We guarantee delivery within 30 minutes or it's free!",
    rating: 4.5,
    totalReviews: 4,
    reviews: [
      {
        name: "Michael Brown",
        date: "2 days ago",
        rating: 5,
        text: "Super fast delivery! The food arrived hot and perfectly packaged. Highly recommend!",
        likes: 18,
        comments: 5
      }
    ],
    foodItems: [
      {
        name: "Traditional Ramen Bowl",
        description: "Hearty Japanese ramen with rich pork broth, soft-boiled egg, and fresh vegetables.",
        price: 18.50,
        image: "🍜"
      }
    ]
  },
  {
    title: "Wide variety of cuisines",
    description: "From local favorites to international dishes, we have something for every taste and craving.",
    rating: 4.6,
    totalReviews: 6,
    reviews: [
      {
        name: "David Chen",
        date: "1 week ago",
        rating: 4,
        text: "Great selection of restaurants. Found my new favorite Thai place through this app!",
        likes: 12,
        comments: 3
      }
    ],
    foodItems: [
      {
        name: "Pad Thai",
        description: "Classic Thai stir-fried noodles with shrimp, tofu, peanuts, and fresh lime.",
        price: 16.75,
        image: "🍝"
      }
    ]
  },
  {
    title: "Easy online ordering",
    description: "Order your favorite meals in just a few taps. Track your delivery in real-time from restaurant to doorstep.",
    rating: 4.7,
    totalReviews: 8,
    reviews: [
      {
        name: "Jessica Martinez",
        date: "3 days ago",
        rating: 5,
        text: "So convenient! The app is easy to use and my order arrived faster than expected.",
        likes: 25,
        comments: 6
      }
    ],
    foodItems: [
      {
        name: "Burger Combo",
        description: "Juicy beef burger with cheese, lettuce, and special sauce. Comes with fries and drink.",
        price: 15.99,
        image: "🍔"
      }
    ]
  }
];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password, keepLoggedIn });

    // Simple validation - navigate to home if both fields are filled
    if (email && password) {
      navigate('/home');
    } else {
      alert('Please fill in both email and password');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#FFB800' : '#E5E7EB' }}>★</span>
    ));
  };

  return (
    <div className="page-container">
      {/* Left Side - Login Form */}
      <div className="left-section">
        <div className="login-box">
          <div className="logo">
            <span className="logo-food">Food</span><br />
            <span className="logo-delivery">delivery</span>
          </div>

          <h1 className="login-title">Login</h1>
          <p className="login-subtitle">
            Sign in with your data that you entered during your registration.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength="8"
                />
                <span
                  className="eye-icon"
                  onClick={togglePasswordVisibility}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => e.key === 'Enter' && togglePasswordVisibility()}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </span>
              </div>
            </div>

            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                id="keepLoggedIn"
                checked={keepLoggedIn}
                onChange={(e) => setKeepLoggedIn(e.target.checked)}
              />
              <label htmlFor="keepLoggedIn">Keep me logged in</label>
            </div>

            <button type="submit" className="login-btn">Login</button>

            <a href="#" className="forgot-link">Forgot password</a>

            <p className="signup-text">
              Don't have an account? <a href="#">Sign up</a>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side - Slider */}
      <div className="right-section">
        <div className="slider-container">
          <div className="slider-content" key={currentSlide}>
            {/* Rating Card */}
            <div className="rating-card">
              <div className="rating-header">
                <div>
                  <div className="rating-label">Overall rating</div>
                  <div className="rating-number">{slides[currentSlide].rating}</div>
                  <div className="rating-stars">
                    {renderStars(Math.floor(slides[currentSlide].rating))}
                    <span className="review-count">{slides[currentSlide].totalReviews} votes</span>
                  </div>
                </div>
                <button type="button" className="leave-review-btn">Leave review</button>
              </div>

              <div className="sort-dropdown">
                Sort by: <strong>Newest first</strong> ▼
              </div>

              {/* Reviews */}
              <div className="reviews-list">
                {slides[currentSlide].reviews.map((review, idx) => (
                  <div key={idx} className="review-item">
                    <div className="review-avatar">👤</div>
                    <div className="review-content">
                      <div className="review-header">
                        <span className="review-name">{review.name}</span>
                        <span className="review-date">{review.date}</span>
                      </div>
                      <div className="review-rating">{renderStars(review.rating)}</div>
                      <p className="review-text">{review.text}</p>
                      <div className="review-actions">
                        <span>👍 {review.likes}</span>
                        <span>💬 {review.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Food Items */}
            <div className="food-items">
              {slides[currentSlide].foodItems.map((item, idx) => (
                <div key={idx} className="food-card">
                  <div className="food-image">{item.image}</div>
                  <div className="food-info">
                    <h3 className="food-name">{item.name}</h3>
                    <p className="food-description">{item.description}</p>
                    <div className="food-footer">
                      <span className="food-price">$ {item.price}</span>
                      <button type="button" className="add-to-cart-btn">+ Add to cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Title and Description */}
            <div className="slide-text">
              <h2>{slides[currentSlide].title}</h2>
              <p>{slides[currentSlide].description}</p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;