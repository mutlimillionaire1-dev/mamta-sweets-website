import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about">
      <section className="section">
        <div className="container">
          <h1>About Mamta Sweets</h1>
          <div className="about-content">
            <div className="about-text">
              <h2>Your Trusted Sweet Destination in Ajmer</h2>
              <p>
                Mamta Sweets is a beloved local bakery and sweet shop located on Hathi Khera Road in Kotra, Ajmer. For years, we have been serving the community with fresh, pure, and delicious sweets, cakes, and snacks.
              </p>
              <p>
                Our mission is to bring joy to every celebration with high-quality, hygienic, and vegetarian products that you can trust. We believe in using only the finest ingredients and maintaining the highest standards of cleanliness in our kitchen.
              </p>
            </div>
            <div className="about-image">
              <img src="/src/assets/images/store-sign.jpg" alt="Mamta Sweets Store" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <h2 className="text-center">Our Story</h2>
          <div className="story-timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <h3>Started with Passion</h3>
              <p>We began with a simple dream: to provide Ajmer with the freshest and most delicious sweets and snacks.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <h3>Built Trust</h3>
              <p>Over the years, we've earned the trust of thousands of families through our commitment to quality and hygiene.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <h3>Expanded Offerings</h3>
              <p>We now offer a wide range of products: mithai, cakes, fast food, namkeen, and catering services.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <h3>Going Digital</h3>
              <p>Today, we're bringing our services online to make ordering easier for our valued customers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-center">Why Choose Mamta Sweets?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🥬</div>
              <h3>100% Vegetarian</h3>
              <p>All our products are completely vegetarian, prepared with care and respect for all dietary preferences.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Fresh Daily</h3>
              <p>We prepare everything fresh every single day using the finest and freshest ingredients available.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧼</div>
              <h3>Hygienic Standards</h3>
              <p>Our kitchen follows strict hygiene protocols to ensure every product is safe and clean.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💝</div>
              <h3>Quality Assured</h3>
              <p>We use premium ingredients and traditional recipes to deliver exceptional taste and quality.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎉</div>
              <h3>Custom Orders</h3>
              <p>We offer customized cakes, bulk orders, and catering services for all your special occasions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Community Focused</h3>
              <p>We're committed to serving our Ajmer community with dedication and care.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container text-center">
          <h2>Visit Us Today!</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
            Experience the taste of fresh, pure, and delicious sweets at Mamta Sweets.
          </p>
          <div className="contact-info">
            <p><strong>📍 Location:</strong> Hathi Khera Road, Kotra, Ajmer, Rajasthan</p>
            <p><strong>📞 Phone:</strong> <a href="tel:+919876543210">+91 98765 43210</a></p>
            <p><strong>⏰ Hours:</strong> 9:00 AM - 10:00 PM Daily</p>
            <p><strong>💬 WhatsApp:</strong> <a href="https://wa.me/919876543210">Message Us</a></p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
