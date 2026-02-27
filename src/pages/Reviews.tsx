import React from 'react';
import './Reviews.css';

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: 'Priya Sharma',
      rating: 5,
      date: '2 weeks ago',
      text: 'One of the best Aalu Tikkis I\'ve had! Crispy on the outside, soft inside. Highly recommended!',
      verified: true,
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      date: '1 month ago',
      text: 'Complete vegetarian & hygienic. Very clean shop. The sweets are fresh and delicious. Highly recommended!',
      verified: true,
    },
    {
      name: 'Anjali Patel',
      rating: 5,
      date: '3 weeks ago',
      text: 'Amazing cakes! Perfect for my daughter\'s birthday. Great service and timely delivery. Will order again!',
      verified: true,
    },
    {
      name: 'Vikram Singh',
      rating: 4,
      date: '1 week ago',
      text: 'Fresh sweets every day. Love their mithai collection. Prices are reasonable. Good quality.',
      verified: true,
    },
    {
      name: 'Meera Gupta',
      rating: 5,
      date: '2 weeks ago',
      text: 'The best place for festival sweets in Ajmer. Ordered bulk mithai for Diwali and everyone loved it!',
      verified: true,
    },
    {
      name: 'Arjun Verma',
      rating: 5,
      date: '3 days ago',
      text: 'Excellent catering service for my office party. Professional team, delicious food, and great presentation.',
      verified: true,
    },
    {
      name: 'Sunita Joshi',
      rating: 4,
      date: '10 days ago',
      text: 'Good quality sweets and snacks. The shop is clean and well-maintained. Friendly staff.',
      verified: true,
    },
    {
      name: 'Deepak Malhotra',
      rating: 5,
      date: '1 week ago',
      text: 'Custom cake was exactly as I wanted. Fresh, delicious, and beautifully designed. Highly satisfied!',
      verified: true,
    },
  ];

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating);
  };

  return (
    <div className="reviews">
      <section className="section">
        <div className="container">
          <h1>Customer Reviews</h1>
          <p className="reviews-intro">
            Read what our happy customers have to say about Mamta Sweets!
          </p>

          <div className="rating-summary">
            <div className="rating-display">
              <div className="rating-number">4.4</div>
              <div className="rating-stars">{renderStars(4)}</div>
              <p className="rating-count">Based on 100+ reviews</p>
            </div>
            <div className="rating-breakdown">
              <div className="rating-bar">
                <span className="rating-label">5 ⭐</span>
                <div className="bar">
                  <div className="fill" style={{ width: '75%' }}></div>
                </div>
                <span className="rating-percent">75%</span>
              </div>
              <div className="rating-bar">
                <span className="rating-label">4 ⭐</span>
                <div className="bar">
                  <div className="fill" style={{ width: '20%' }}></div>
                </div>
                <span className="rating-percent">20%</span>
              </div>
              <div className="rating-bar">
                <span className="rating-label">3 ⭐</span>
                <div className="bar">
                  <div className="fill" style={{ width: '5%' }}></div>
                </div>
                <span className="rating-percent">5%</span>
              </div>
            </div>
          </div>

          <div className="reviews-grid">
            {reviews.map((review, idx) => (
              <div key={idx} className="review-card">
                <div className="review-header">
                  <div className="reviewer-info">
                    <h3>{review.name}</h3>
                    <p className="review-date">{review.date}</p>
                  </div>
                  {review.verified && <span className="verified-badge">✓ Verified</span>}
                </div>
                <div className="review-rating">{renderStars(review.rating)}</div>
                <p className="review-text">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container text-center">
          <h2>Share Your Experience</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
            Have you visited Mamta Sweets? We'd love to hear about your experience!
          </p>
          <div className="review-cta">
            <p>Rate us on Google, Facebook, or leave a review via WhatsApp</p>
            <div className="review-buttons">
              <a href="https://www.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                📍 Google Reviews
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                📘 Facebook
              </a>
              <a href="https://wa.me/919876543210?text=Hi%20Mamta%20Sweets%2C%20I%20would%20like%20to%20share%20my%20review" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-center">What Makes Us Special?</h2>
          <div className="features-highlight">
            <div className="feature">
              <div className="feature-emoji">🥬</div>
              <h3>100% Vegetarian</h3>
              <p>All products are completely vegetarian and prepared with care</p>
            </div>
            <div className="feature">
              <div className="feature-emoji">✨</div>
              <h3>Fresh Daily</h3>
              <p>Everything is made fresh every day with premium ingredients</p>
            </div>
            <div className="feature">
              <div className="feature-emoji">🧼</div>
              <h3>Hygienic</h3>
              <p>Strict hygiene standards and clean kitchen practices</p>
            </div>
            <div className="feature">
              <div className="feature-emoji">💝</div>
              <h3>Quality Assured</h3>
              <p>Premium ingredients and traditional recipes for exceptional taste</p>
            </div>
            <div className="feature">
              <div className="feature-emoji">🎉</div>
              <h3>Custom Orders</h3>
              <p>Customized cakes and catering for all your special occasions</p>
            </div>
            <div className="feature">
              <div className="feature-emoji">❤️</div>
              <h3>Community Focused</h3>
              <p>Dedicated to serving Ajmer with excellence and care</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
