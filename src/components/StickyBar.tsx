import React from 'react';
import './StickyBar.css';
import { businessConfig, getWhatsAppLink, getGoogleMapsLink } from '../config/business';

const StickyBar: React.FC = () => {
  const phoneNumber = businessConfig.phone;
  const mapsUrl = getGoogleMapsLink();

  return (
    <div className="sticky-bar">
      <a
        href={`tel:${phoneNumber}`}
        className="sticky-btn call-btn"
        title="Call Us"
      >
        📞 Call
      </a>
      <a
        href={getWhatsAppLink('Hi Mamta Sweets, I would like to place an order')}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-btn whatsapp-btn"
        title="WhatsApp Order"
      >
        💬 WhatsApp
      </a>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-btn directions-btn"
        title="Get Directions"
      >
        📍 Directions
      </a>
    </div>
  );
};

export default StickyBar;
