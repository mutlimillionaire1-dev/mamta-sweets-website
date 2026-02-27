import React from 'react';
import './Footer.css';
import { businessConfig } from '../config/business';

interface FooterProps {
  onNavigate: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mamta Sweets</h3>
            <p>Your trusted destination for fresh, pure, and delicious sweets, cakes, and snacks in Ajmer.</p>
            <div className="social-links">
              <a href={businessConfig.social.facebook} target="_blank" rel="noopener noreferrer">📘</a>
              <a href={businessConfig.social.instagram} target="_blank" rel="noopener noreferrer">📷</a>
              <a href={businessConfig.social.whatsappBusiness} target="_blank" rel="noopener noreferrer">💬</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => onNavigate('menu')}>Menu</button></li>
              <li><button onClick={() => onNavigate('custom-cake')}>Custom Cakes</button></li>
              <li><button onClick={() => onNavigate('catering')}>Catering</button></li>
              <li><button onClick={() => onNavigate('gallery')}>Gallery</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📍 {businessConfig.address.fullAddress}</p>
            <p>📞 <a href={`tel:${businessConfig.phone}`}>{businessConfig.phone}</a></p>
            <p>💬 <a href={businessConfig.social.whatsappBusiness}>WhatsApp Us</a></p>
            <p>⏰ {businessConfig.hours.allDays} Daily</p>
          </div>

          <div className="footer-section">
            <h4>Why Choose Us?</h4>
            <ul>
              <li>✓ 100% Vegetarian</li>
              <li>✓ Fresh Daily Preparation</li>
              <li>✓ Clean Kitchen Standards</li>
              <li>✓ Safe Packaging</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Mamta Sweets. All rights reserved.</p>
          <p>Made with ❤️ for Ajmer</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
