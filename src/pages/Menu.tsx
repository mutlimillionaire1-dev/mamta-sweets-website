import React, { useState } from 'react';
import './Menu.css';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('mithai');

  const menuItems = {
    mithai: [
      { name: 'Kaju Katli', price: '₹300/box', description: 'Delicious cashew fudge' },
      { name: 'Gulab Jamun', price: '₹150/box', description: 'Soft and sweet milk solids' },
      { name: 'Rasgulla', price: '₹180/box', description: 'Spongy cottage cheese balls' },
      { name: 'Soan Papdi', price: '₹250/box', description: 'Crispy and flaky sweet' },
      { name: 'Barfi', price: '₹200/box', description: 'Traditional milk fudge' },
      { name: 'Laddu', price: '₹150/box', description: 'Round sweet balls' },
    ],
    cakes: [
      { name: 'Birthday Cakes', price: '₹500+', description: 'Custom designed for your special day' },
      { name: 'Anniversary Cakes', price: '₹600+', description: 'Celebrate your love' },
      { name: 'Photo Cakes', price: '₹800+', description: 'Your photo on the cake' },
      { name: 'Eggless Cakes', price: '₹400+', description: 'Pure vegetarian option' },
      { name: 'Chocolate Cakes', price: '₹500+', description: 'Rich and decadent' },
      { name: 'Fruit Cakes', price: '₹550+', description: 'Fresh fruit layers' },
    ],
    fastfood: [
      { name: 'Aalu Tikki', price: '₹40-60', description: 'Crispy potato patty' },
      { name: 'Pizza', price: '₹100-150', description: 'Cheesy and delicious' },
      { name: 'Pasta', price: '₹80-120', description: 'Italian style pasta' },
      { name: 'Burger', price: '₹60-100', description: 'Tasty and filling' },
      { name: 'Dosa', price: '₹50-80', description: 'South Indian specialty' },
      { name: 'Chole Bhature', price: '₹60-90', description: 'Fluffy and savory' },
    ],
    namkeen: [
      { name: 'Bhujia', price: '₹120/box', description: 'Spicy and crunchy' },
      { name: 'Mixture', price: '₹100/box', description: 'Mixed savory snacks' },
      { name: 'Mathri', price: '₹80/box', description: 'Crispy crackers' },
      { name: 'Chikhalwali', price: '₹150/box', description: 'Traditional savory' },
      { name: 'Moong Dal', price: '₹90/box', description: 'Roasted lentils' },
      { name: 'Chakli', price: '₹100/box', description: 'Spiral savory snack' },
    ],
  };

  const categories = [
    { id: 'mithai', label: 'Mithai (Sweets)', emoji: '🍬' },
    { id: 'cakes', label: 'Cakes', emoji: '🍰' },
    { id: 'fastfood', label: 'Fast Food', emoji: '🍕' },
    { id: 'namkeen', label: 'Namkeen', emoji: '🥨' },
  ];

  const whatsappMessage = (itemName: string) => {
    return `Hi Mamta Sweets, I would like to order ${itemName}`;
  };

  return (
    <div className="menu">
      <section className="section">
        <div className="container">
          <h1>Our Menu</h1>
          <p className="menu-intro">
            Browse our delicious selection of fresh sweets, cakes, fast food, and namkeen. Order via WhatsApp for quick delivery!
          </p>

          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="tab-emoji">{cat.emoji}</span>
                <span className="tab-label">{cat.label}</span>
              </button>
            ))}
          </div>

          <div className="menu-items">
            {menuItems[activeCategory as keyof typeof menuItems].map((item, idx) => (
              <div key={idx} className="menu-item">
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <p className="item-price">{item.price}</p>
                </div>
                <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage(item.name))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-small"
                >
                  Order
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container text-center">
          <h2>Special Festival Offers</h2>
          <p>Get amazing discounts on bulk orders for festivals and special occasions!</p>
          <a href="https://wa.me/919876543210?text=Hi%20Mamta%20Sweets%2C%20I%20am%20interested%20in%20festival%20offers" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Inquire About Festival Offers
          </a>
        </div>
      </section>
    </div>
  );
};

export default Menu;
