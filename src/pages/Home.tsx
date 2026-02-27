import React from 'react';
import './Home.css';

interface HomeProps {
  onNavigate: (page: any) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const categories = [
    { emoji: '🍬', name: 'Mithai', page: 'menu' },
    { emoji: '🍰', name: 'Cakes', page: 'menu' },
    { emoji: '🍕', name: 'Fast Food', page: 'menu' },
    { emoji: '🥨', name: 'Namkeen', page: 'menu' },
    { emoji: '🎉', name: 'Party Orders', page: 'catering' },
  ];

  const bestsellers = [
    { name: 'Aalu Tikki', price: '₹40-60', image: 'aalu-tikki.jpg' },
    { name: 'Kaju Katli', price: '₹300/box', image: 'wQAJ2DV7B0uW.jpg' },
    { name: 'Custom Cakes', price: '₹500+', image: 'e6x2DEiUg8YN.jpg' },
    { name: 'Festival Specials', price: 'Varies', image: 'yS5cno91PCiM.jpg' },
  ];

  const reviews = [
    { name: 'Priya Sharma', rating: 5, text: 'One of the best Aalu Tikkis I\'ve had! Crispy and delicious.' },
    { name: 'Rajesh Kumar', rating: 5, text: 'Complete vegetarian & hygienic. Very clean shop. Highly recommended!' },
    { name: 'Anjali Patel', rating: 5, text: 'Amazing cakes! Perfect for my daughter\'s birthday. Great service.' },
    { name: 'Vikram Singh', rating: 4, text: 'Fresh sweets every day. Love their mithai collection.' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh. Pure. Delicious.</h1>
          <p>Ajmer's trusted destination for sweets, cakes & fast food.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => onNavigate('menu')}>
              📋 Order Now
            </button>
            <a href="tel:+919876543210" className="btn btn-secondary">
              📞 Call Us
            </a>
            <a href="https://maps.google.com/?q=Mamta+Sweets+Ajmer" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              📍 Get Directions
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/src/assets/images/products.jpg" alt="Mamta Sweets Products" />
        </div>
      </section>

      {/* Quick Categories */}
      <section className="section section-light">
        <div className="container">
          <h2 className="text-center">What We Offer</h2>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="category-card"
                onClick={() => onNavigate(cat.page)}
              >
                <div className="category-emoji">{cat.emoji}</div>
                <h3>{cat.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section">
        <div className="container">
          <h2 className="text-center">Our Best Sellers</h2>
          <div className="grid grid-4">
            {bestsellers.map((item, idx) => (
              <div key={idx} className="card">
                <img src={`/src/assets/images/${item.image}`} alt={item.name} className="card-image" />
                <div className="card-content">
                  <h3>{item.name}</h3>
                  <p className="price">{item.price}</p>
                  <a href="https://wa.me/919876543210?text=Hi%20Mamta%20Sweets%2C%20I%20would%20like%20to%20order" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small">
                    Order via WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hygiene & Quality Promise */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="text-center">Our Promise to You</h2>
          <div className="promises-grid">
            <div className="promise-card">
              <div className="promise-icon">🥬</div>
              <h3>100% Vegetarian</h3>
              <p>All our products are completely vegetarian and prepared with care.</p>
            </div>
            <div className="promise-card">
              <div className="promise-icon">✨</div>
              <h3>Fresh Daily Preparation</h3>
              <p>Everything is made fresh every day using the finest ingredients.</p>
            </div>
            <div className="promise-card">
              <div className="promise-icon">🧼</div>
              <h3>Clean Kitchen Standards</h3>
              <p>Our kitchen follows strict hygiene and cleanliness standards.</p>
            </div>
            <div className="promise-card">
              <div className="promise-icon">📦</div>
              <h3>Safe Packaging</h3>
              <p>All products are packed safely and hygienically for your peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section section-light">
        <div className="container">
          <h2 className="text-center">What Our Customers Say</h2>
          <div className="rating-badge">
            <div className="rating-number">4.4</div>
            <div className="rating-stars">⭐⭐⭐⭐</div>
            <p>Based on 100+ reviews</p>
          </div>
          <div className="reviews-grid">
            {reviews.map((review, idx) => (
              <div key={idx} className="review-card">
                <div className="review-stars">
                  {'⭐'.repeat(review.rating)}
                </div>
                <p className="review-text">"{review.text}"</p>
                <p className="review-author">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container text-center">
          <h2>Ready to Order?</h2>
          <p>Contact us today for fresh sweets, cakes, and delicious snacks!</p>
          <div className="cta-buttons">
            <a href="https://wa.me/919876543210?text=Hi%20Mamta%20Sweets%2C%20I%20would%20like%20to%20place%20an%20order" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              💬 Order via WhatsApp
            </a>
            <a href="tel:+919876543210" className="btn btn-secondary">
              📞 Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
