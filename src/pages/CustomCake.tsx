import React, { useState } from 'react';
import './CustomCake.css';

const CustomCake: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    flavor: 'vanilla',
    weight: '1kg',
    message: '',
    date: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Mamta Sweets, I would like to order a custom cake:\n- Name: ${formData.name}\n- Flavor: ${formData.flavor}\n- Weight: ${formData.weight}\n- Message: ${formData.message}\n- Date: ${formData.date}\n- Phone: ${formData.phone}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`);
  };

  const cakeGallery = [
    { image: 'e6x2DEiUg8YN.jpg', name: 'Birthday Cake' },
    { image: 'JKXfkUC55IXd.png', name: 'Eggless Cake' },
    { image: '9omeP2QSWyfZ.jpg', name: 'Custom Design' },
  ];

  return (
    <div className="custom-cake">
      <section className="section">
        <div className="container">
          <h1>Custom Cake Orders</h1>
          <p className="intro-text">
            Create your perfect cake for any occasion! Choose your flavor, size, and customize with your message.
          </p>

          <div className="cake-section">
            <div className="cake-gallery">
              <h2>Cake Gallery</h2>
              <div className="gallery-grid">
                {cakeGallery.map((cake, idx) => (
                  <div key={idx} className="gallery-item">
                    <img src={`/src/assets/images/${cake.image}`} alt={cake.name} />
                    <p>{cake.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="cake-form">
              <h2>Order Your Custom Cake</h2>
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
                  <label htmlFor="flavor">Cake Flavor *</label>
                  <select
                    id="flavor"
                    name="flavor"
                    value={formData.flavor}
                    onChange={handleChange}
                    required
                  >
                    <option value="vanilla">Vanilla</option>
                    <option value="chocolate">Chocolate</option>
                    <option value="strawberry">Strawberry</option>
                    <option value="butterscotch">Butterscotch</option>
                    <option value="black-forest">Black Forest</option>
                    <option value="red-velvet">Red Velvet</option>
                    <option value="carrot">Carrot Cake</option>
                    <option value="custom">Custom Flavor</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="weight">Cake Size *</label>
                  <select
                    id="weight"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                  >
                    <option value="500g">500g (₹400)</option>
                    <option value="1kg">1 kg (₹600)</option>
                    <option value="1.5kg">1.5 kg (₹800)</option>
                    <option value="2kg">2 kg (₹1000)</option>
                    <option value="2.5kg">2.5 kg (₹1200)</option>
                    <option value="3kg">3 kg (₹1400)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Cake Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter message for the cake (e.g., Happy Birthday Raj!)"
                    rows={3}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="date">Delivery Date *</label>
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

                <button type="submit" className="btn btn-primary btn-large">
                  Order Custom Cake via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <h2 className="text-center">Why Order Custom Cakes from Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🎨</div>
              <h3>Custom Design</h3>
              <p>Design your cake exactly as you imagine it</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">✨</div>
              <h3>Fresh Ingredients</h3>
              <p>Made with premium, fresh ingredients</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🥬</div>
              <h3>100% Vegetarian</h3>
              <p>All cakes are completely vegetarian</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">⏰</div>
              <h3>Quick Turnaround</h3>
              <p>Order today, receive within 24-48 hours</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2>Need Help?</h2>
          <p>Call us or message on WhatsApp to discuss your custom cake requirements</p>
          <div className="contact-buttons">
            <a href="tel:+919876543210" className="btn btn-primary">
              📞 Call Now
            </a>
            <a href="https://wa.me/919876543210?text=Hi%20Mamta%20Sweets%2C%20I%20would%20like%20to%20order%20a%20custom%20cake" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomCake;
