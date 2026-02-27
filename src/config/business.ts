// Business Configuration for Mamta Sweets
export const businessConfig = {
  name: 'Mamta Sweets',
  nameHindi: 'ममता स्वीट्स',
  
  // Contact Information
  phone: '+91 7942691073',
  phoneRaw: '7942691073',
  whatsapp: 'https://wa.me/917942691073',
  email: 'info@mamtasweets.com',
  
  // Address
  address: {
    street: 'No. 7, Pragati Nagar, Kotra, Hathi Khera Road',
    area: 'H Upadhyay Nagar',
    city: 'Ajmer',
    state: 'Rajasthan',
    zipcode: '305004',
    country: 'India',
    fullAddress: 'No. 7, Pragati Nagar, Kotra, Hathi Khera Road, H Upadhyay Nagar, Ajmer-305004, Rajasthan',
  },
  
  // Business Hours
  hours: {
    weekday: '11:00 AM - 11:00 PM',
    weekend: '11:00 AM - 11:00 PM',
    allDays: '11:00 AM - 11:00 PM',
    opensAt: '11:00',
    closesAt: '23:00',
    openAllDays: true,
  },
  
  // Social Media
  social: {
    instagram: 'https://www.instagram.com/mamtabakers',
    facebook: 'https://www.facebook.com/mamtasweets',
    whatsappBusiness: 'https://wa.me/917942691073',
  },
  
  // Website
  website: 'https://mamtasweets.com',
  
  // Coordinates for Google Maps
  coordinates: {
    lat: 26.1344,
    lng: 74.6345,
  },
  
  // Business Description
  description: 'Mamta Sweets - Ajmer\'s trusted destination for fresh, pure, and delicious sweets, cakes, and snacks. 100% vegetarian, hygienic kitchen, custom cakes, and catering services.',
  
  // Ratings
  rating: 4.4,
  reviewCount: 100,
};

// Helper function to get WhatsApp message link
export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/917942691073?text=${encodeURIComponent(message)}`;
};

// Helper function to get call link
export const getCallLink = () => {
  return `tel:+917942691073`;
};

// Helper function to get Google Maps link
export const getGoogleMapsLink = () => {
  return `https://maps.google.com/?q=${encodeURIComponent(businessConfig.address.fullAddress)}`;
};
