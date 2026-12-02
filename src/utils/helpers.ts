// Format price to Indonesian Rupiah
export const formatPrice = (price, currency = 'IDR') => {
  if (!price && price !== 0) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

// Format date to Indonesian locale
export const formatDate = (dateStr, lang = 'id') => {
  if (!dateStr) return '-';
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

// Format date short
export const formatDateShort = (dateStr, lang = 'id') => {
  if (!dateStr) return '-';
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

// Generate unique booking ID
export const generateBookingId = () => {
  const prefix = 'RW';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

// Get weather condition icon
export const getWeatherIcon = (condition) => {
  const icons = {
    'sunny': '☀️',
    'partly-cloudy': '⛅',
    'cloudy': '☁️',
    'rainy': '🌧️',
    'stormy': '⛈️',
    'foggy': '🌫️',
    'windy': '💨',
  };
  return icons[condition] || '🌤️';
};

// Get category icon
export const getCategoryIcon = (category) => {
  const icons = {
    'nature': '🌿',
    'culture': '🏛️',
    'culinary': '🍛',
    'shopping': '🛍️',
    'adventure': '🧗',
    'experience': '🎨',
  };
  return icons[category] || '📍';
};

// Calculate number of nights
export const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const diff = outDate.getTime() - inDate.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
};

// Calculate total hotel price
export const calculateTotalHotelPrice = (pricePerNight, nights, rooms = 1) => {
  return pricePerNight * nights * rooms;
};

// Calculate trip price
export const calculateTripPrice = (trip, tripType, adults, kids) => {
  if (!trip || !trip.price) return 0;
  const basePrice = trip.price[tripType] || trip.price.standard || 0;
  const totalPeople = adults + kids;
  if (tripType === 'family') {
    return basePrice; // flat family price
  }
  return basePrice * totalPeople;
};

// Slugify text
export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

// Get today's date string (YYYY-MM-DD)
export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

// Get date N days from now
export const getDateFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

// Get minimum checkout date (day after checkin)
export const getMinCheckoutDate = (checkInDate) => {
  if (!checkInDate) return getTodayString();
  const date = new Date(checkInDate);
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
};

// Render star rating (returns array of star states)
export const getStarArray = (rating, maxStars = 5) => {
  const stars = [];
  for (let i = 1; i <= maxStars; i++) {
    if (i <= Math.floor(rating)) {
      stars.push('full');
    } else if (i - 0.5 <= rating) {
      stars.push('half');
    } else {
      stars.push('empty');
    }
  }
  return stars;
};

// Format rating display
export const formatRating = (rating) => {
  if (!rating) return '0.0';
  return parseFloat(rating).toFixed(1);
};

// Get category color classes
export const getCategoryColors = (category) => {
  const colors = {
    nature: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', active: 'bg-green-600 text-white' },
    culture: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200', active: 'bg-amber-600 text-white' },
    culinary: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200', active: 'bg-orange-700 text-white' },
    shopping: { bg: 'bg-pink-100', text: 'text-pink-700', border: 'border-pink-200', active: 'bg-pink-600 text-white' },
    adventure: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200', active: 'bg-red-600 text-white' },
    experience: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200', active: 'bg-purple-600 text-white' },
  };
  return colors[category] || { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200', active: 'bg-gray-600 text-white' };
};

// Score regions for AI recommendation
export const scoreRegionForCategories = (region, selectedCategories) => {
  if (!selectedCategories || selectedCategories.length === 0) return 0;
  let score = 0;
  selectedCategories.forEach(cat => {
    if (region.categories?.includes(cat)) score += 10;
  });
  return score;
};

// Deep clone object
export const deepClone = (obj) => {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch {
    return obj;
  }
};

// Format time (HH:MM)
export const formatTime = (time) => {
  if (!time) return '';
  return time.length === 5 ? time : time.substring(0, 5);
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Check if rain probability is high (alert threshold)
export const isHighRainProbability = (probability) => {
  return probability >= 70;
};

// Get rain alert level
export const getRainAlertLevel = (probability) => {
  if (probability >= 80) return 'danger';
  if (probability >= 60) return 'warning';
  if (probability >= 40) return 'info';
  return null;
};
