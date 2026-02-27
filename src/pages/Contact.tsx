import React, { useState } from 'react';
import './Contact.css';
import { businessConfig, getWhatsAppLink, getGoogleMapsLink } from '../config/business';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Mamta Sweets,\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
    window.open(getWhatsAppLink(message));
  };

  return (
    <div className="contact">
      <section className="section">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="contact-intro">
            Have questions? Want to place an order? Get in touch with us today!
          </p>

          <div className="contact-section">
            <div className="contact-info">
              <h2>Get in Touch</h2>

              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3>Location</h3>
                <p>{businessConfig.address.street}</p>
                <p>{businessConfig.address.city}, {businessConfig.address.state}</p>
                <a href={getGoogleMapsLink()} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-outline">
                  View on Map
                </a>
              </div>

              <div className="info-card">
                <div className="info-icon">📞</div>
                <h3>Phone</h3>
                <p>
                  <a href={`tel:${businessConfig.phone}`}>{businessConfig.phone}</a>
                </p>
                <p className="info-subtext">Call us anytime during business hours</p>
              </div>

              <div className="info-card">
                <div className="info-icon">💬</div>
                <h3>WhatsApp</h3>
                <p>
                  <a href={businessConfig.social.whatsappBusiness} target="_blank" rel="noopener noreferrer">
                    Message us on WhatsApp
                  </a>
                </p>
                <p className="info-subtext">Quick responses for orders and inquiries</p>
              </div>

              <div className="info-card">
                <div className="info-icon">⏰</div>
                <h3>Business Hours</h3>
                <p><strong>Monday - Sunday</strong></p>
                <p>{businessConfig.hours.allDays}</p>
                <p className="info-subtext">Open all days including holidays</p>
              </div>

              <div className="info-card">
                <div className="info-icon">📧</div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:info@mamtasweets.com">info@mamtasweets.com</a>
                </p>
                <p className="info-subtext">We'll respond within 24 hours</p>
              </div>
            </div>

            <div className="contact-form">
              <h2>Send us a Message</h2>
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
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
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
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Place an Order</option>
                    <option value="catering">Catering Inquiry</option>
                    <option value="custom-cake">Custom Cake Order</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us how we can help..."
                    rows={5}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-large">
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <h2 className="text-center">Find Us on the Map</h2>
          <div className="map-container">
            <iframe
              title="Mamta Sweets Location"
              width="100%"
              height="400"
              frameBorder="0"
              style={{ border: 0, borderRadius: '12px' }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.2345678901234!2d74.6345!3d26.1344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA4JzAyLjQiTiA3NMKwMzgnMDUuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2>Quick Contact Options</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
            Choose your preferred way to reach us
          </p>
          <div className="quick-contact">
            <a href={`tel:${businessConfig.phone}`} className="btn btn-primary">
              📞 Call Now
            </a>
            <a href={businessConfig.social.whatsappBusiness} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              💬 WhatsApp
            </a>
            <a href={getGoogleMapsLink()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              📍 Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
