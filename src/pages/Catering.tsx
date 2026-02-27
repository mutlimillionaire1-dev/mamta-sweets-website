import React, { useState } from 'react';
import './Catering.css';

const Catering: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    eventType: 'wedding',
    guestCount: '',
    date: '',
    phone: '',
    requirements: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Mamta Sweets, I need catering services:\n- Name: ${formData.name}\n- Event: ${formData.eventType}\n- Guests: ${formData.guestCount}\n- Date: ${formData.date}\n- Phone: ${formData.phone}\n- Requirements: ${formData.requirements}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`);
  };

  const services = [
    {
      title: 'Weddings',
      emoji: '💒',
      description: 'Complete wedding catering with customized menu and decoration',
      minOrder: '100+ guests',
    },
    {
      title: 'Birthday Parties',
      emoji: '🎂',
      description: 'Themed cakes, snacks, and sweets for memorable celebrations',
      minOrder: '20+ guests',
    },
    {
      title: 'Office Events',
      emoji: '🏢',
      description: 'Corporate catering with variety of sweets and snacks',
      minOrder: '50+ items',
    },
    {
      title: 'Festival Orders',
      emoji: '🎉',
      description: 'Bulk mithai and namkeen orders for Diwali, Holi, and more',
      minOrder: '5kg+',
    },
  ];

  return (
    <div className="catering">
      <section className="section">
        <div className="container">
          <h1>Catering & Bulk Orders</h1>
          <p className="intro-text">
            Make your events special with our delicious catering services. We handle weddings, parties, corporate events, and festival orders.
          </p>

          <div className="services-grid">
            {services.map((service, idx) => (
              <div key={idx} className="service-card">
                <div className="service-emoji">{service.emoji}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="min-order">Minimum: {service.minOrder}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="catering-section">
            <div className="catering-info">
              <h2>Why Choose Mamta Sweets for Catering?</h2>
              <ul className="features-list">
                <li>✓ 100% Vegetarian Options</li>
                <li>✓ Fresh Preparation on Order</li>
                <li>✓ Customizable Menus</li>
                <li>✓ Hygienic Packaging & Delivery</li>
                <li>✓ Competitive Pricing</li>
                <li>✓ Quick Turnaround Time</li>
                <li>✓ Experienced Team</li>
                <li>✓ Flexible Quantities</li>
              </ul>
            </div>

            <div className="catering-form">
              <h2>Request Catering Quote</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="eventType">Event Type *</label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="wedding">Wedding</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="festival">Festival Order</option>
                    <option value="other">Other Event</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="guestCount">Number of Guests/Items *</label>
                  <input
                    type="number"
                    id="guestCount"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    required
                    placeholder="e.g., 100"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="date">Event Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="requirements">Special Requirements (Optional)</label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Any specific items, preferences, or dietary requirements?"
                    rows={4}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-large">
                  Send Catering Request via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-center">Catering Menu Highlights</h2>
          <div className="menu-highlights">
            <div className="menu-category">
              <h3>🍬 Mithai Selection</h3>
              <ul>
                <li>Kaju Katli</li>
                <li>Gulab Jamun</li>
                <li>Rasgulla</li>
                <li>Barfi</li>
                <li>Laddu</li>
                <li>Soan Papdi</li>
              </ul>
            </div>
            <div className="menu-category">
              <h3>🥨 Namkeen Selection</h3>
              <ul>
                <li>Bhujia</li>
                <li>Mixture</li>
                <li>Mathri</li>
                <li>Chakli</li>
                <li>Moong Dal</li>
                <li>Chikhalwali</li>
              </ul>
            </div>
            <div className="menu-category">
              <h3>🍰 Cake Selection</h3>
              <ul>
                <li>Birthday Cakes</li>
                <li>Anniversary Cakes</li>
                <li>Photo Cakes</li>
                <li>Eggless Cakes</li>
                <li>Custom Designs</li>
                <li>Themed Cakes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container text-center">
          <h2>Questions? Let's Talk!</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
            Contact us directly to discuss your catering needs and get a custom quote.
          </p>
          <div className="contact-buttons">
            <a href="tel:+919876543210" className="btn btn-primary">
              📞 Call Us
            </a>
            <a href="https://wa.me/919876543210?text=Hi%20Mamta%20Sweets%2C%20I%20need%20catering%20services" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catering;
