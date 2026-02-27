import React, { useState } from 'react';
import './Gallery.css';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: 'products.jpg', alt: 'Fresh Sweets', category: 'products' },
    { src: 'wQAJ2DV7B0uW.jpg', alt: 'Mithai Collection', category: 'products' },
    { src: 'w2fhKPCKxCKV.jpg', alt: 'Sweet Platter', category: 'products' },
    { src: 'yS5cno91PCiM.jpg', alt: 'Gulab Jamun & More', category: 'products' },
    { src: 'e6x2DEiUg8YN.jpg', alt: 'Birthday Cake', category: 'cakes' },
    { src: 'JKXfkUC55IXd.png', alt: 'Eggless Cake', category: 'cakes' },
    { src: '9omeP2QSWyfZ.jpg', alt: 'Custom Cake', category: 'cakes' },
    { src: 'PO3QUUN6QpOG.jpeg', alt: 'Namkeen Mix', category: 'namkeen' },
    { src: 'CVM11rxHBklN.jpg', alt: 'Savory Snacks', category: 'namkeen' },
    { src: 'dirJZghTHDLu.jpg', alt: 'Bhujia', category: 'namkeen' },
    { src: 'aalu-tikki.jpg', alt: 'Aalu Tikki', category: 'fastfood' },
    { src: 'store-sign.jpg', alt: 'Mamta Sweets Store', category: 'store' },
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'products', label: 'Sweets' },
    { id: 'cakes', label: 'Cakes' },
    { id: 'namkeen', label: 'Namkeen' },
    { id: 'fastfood', label: 'Fast Food' },
    { id: 'store', label: 'Store' },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="gallery">
      <section className="section">
        <div className="container">
          <h1>Gallery</h1>
          <p className="gallery-intro">
            Explore our delicious products, beautiful cakes, and hygienic kitchen. See why Mamta Sweets is Ajmer's trusted sweet destination!
          </p>

          <div className="gallery-filters">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredImages.map((image, idx) => (
              <div
                key={idx}
                className="gallery-item"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={`/src/assets/images/${image.src}`}
                  alt={image.alt}
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <p>{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              ✕
            </button>
            <img src={`/src/assets/images/${selectedImage}`} alt="Gallery" />
          </div>
        </div>
      )}

      <section className="section section-cream">
        <div className="container text-center">
          <h2>Why Our Hygiene Matters</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
            We maintain the highest standards of cleanliness and hygiene in our kitchen and shop.
          </p>
          <div className="hygiene-points">
            <div className="hygiene-card">
              <div className="hygiene-icon">🧼</div>
              <h3>Clean Kitchen</h3>
              <p>Daily sanitization and strict hygiene protocols</p>
            </div>
            <div className="hygiene-card">
              <div className="hygiene-icon">✓</div>
              <h3>Quality Control</h3>
              <p>Every product is checked for quality and freshness</p>
            </div>
            <div className="hygiene-card">
              <div className="hygiene-icon">📦</div>
              <h3>Safe Packaging</h3>
              <p>Hygienic and secure packaging for all products</p>
            </div>
            <div className="hygiene-card">
              <div className="hygiene-icon">🥬</div>
              <h3>Fresh Ingredients</h3>
              <p>Only premium and fresh ingredients used</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2>Want to See More?</h2>
          <p>Visit us in person or follow us on social media for daily updates!</p>
          <div className="social-buttons">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              📘 Facebook
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              📷 Instagram
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
