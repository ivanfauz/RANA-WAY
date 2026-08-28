import { destinations } from './destinations';
import { culinary } from './culinary';
import { hotels } from './hotels';
import { regions } from './regions';

// Score a region based on how many items match selected categories
export const scoreRegionForCategories = (region, selectedCategories) => {
  if (!selectedCategories || selectedCategories.length === 0) return 0;
  let score = 0;
  selectedCategories.forEach(cat => {
    if (region.categories && region.categories.includes(cat)) {
      score += 10;
    }
  });
  // Bonus for destinations in the region
  const regionDests = destinations.filter(d => d.regionId === region.id);
  selectedCategories.forEach(cat => {
    const catDests = regionDests.filter(d => d.category === cat);
    score += catDests.length * 3;
  });
  return score;
};

// Get recommended regions based on selected categories
export const getRecommendedRegions = (selectedCategories, limit = 6) => {
  if (!selectedCategories || selectedCategories.length === 0) {
    return regions.slice(0, limit);
  }
  const scored = regions.map(region => ({
    ...region,
    score: scoreRegionForCategories(region, selectedCategories)
  }));
  return scored
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

// Get recommended destinations for a region and categories
export const getRecommendedDestinations = (regionId, categories, limit = 6) => {
  let filtered = destinations;
  if (regionId) {
    filtered = filtered.filter(d => d.regionId === regionId);
  }
  if (categories && categories.length > 0) {
    filtered = filtered.filter(d => categories.includes(d.category));
  }
  return filtered.sort((a, b) => b.rating - a.rating).slice(0, limit);
};

// Category mapping
export const categoryMap = {
  nature: {
    id: 'Nature Explorer',
    en: 'Nature Explorer',
    icon: '🌿',
    color: 'bg-green-100 text-green-700',
    activeColor: 'bg-green-600 text-white',
    description: {
      id: 'Gunung, danau, pantai, air terjun, geopark, kebun teh',
      en: 'Mountains, lakes, beaches, waterfalls, geopark, tea gardens'
    }
  },
  culture: {
    id: 'Culture Seeker',
    en: 'Culture Seeker',
    icon: '🏛️',
    color: 'bg-amber-100 text-amber-700',
    activeColor: 'bg-amber-600 text-white',
    description: {
      id: 'Budaya, sejarah, adat, heritage, museum, rumah gadang',
      en: 'Culture, history, customs, heritage, museums, rumah gadang'
    }
  },
  culinary: {
    id: 'Culinary Hunter',
    en: 'Culinary Hunter',
    icon: '🍛',
    color: 'bg-orange-100 text-orange-700',
    activeColor: 'bg-orange-600 text-white',
    description: {
      id: 'Makanan khas, restoran, kuliner tradisional, produk pangan',
      en: 'Local food, restaurants, traditional cuisine, food products'
    }
  },
  shopping: {
    id: 'Shopping Explorer',
    en: 'Shopping Explorer',
    icon: '🛍️',
    color: 'bg-pink-100 text-pink-700',
    activeColor: 'bg-pink-600 text-white',
    description: {
      id: 'Oleh-oleh, UMKM, kerajinan, pasar, produk lokal',
      en: 'Souvenirs, local crafts, traditional market, local products'
    }
  },
  adventure: {
    id: 'Adventure Seeker',
    en: 'Adventure Seeker',
    icon: '🧗',
    color: 'bg-red-100 text-red-700',
    activeColor: 'bg-red-600 text-white',
    description: {
      id: 'Hiking, trekking, surfing, rafting, climbing, camping, paralayang',
      en: 'Hiking, trekking, surfing, rafting, climbing, camping, paragliding'
    }
  },
  experience: {
    id: 'Experience Chaser',
    en: 'Experience Chaser',
    icon: '🎨',
    color: 'bg-purple-100 text-purple-700',
    activeColor: 'bg-purple-600 text-white',
    description: {
      id: 'Tradisi, workshop, festival, aktivitas budaya, pengalaman lokal',
      en: 'Traditions, workshops, festivals, cultural activities, local experiences'
    }
  }
};

// AI recommendation engine helpers
export const findDestinationsByKeyword = (keyword) => {
  const kw = keyword.toLowerCase();
  return destinations.filter(d =>
    d.name.toLowerCase().includes(kw) ||
    d.description.id.toLowerCase().includes(kw) ||
    d.description.en.toLowerCase().includes(kw) ||
    d.tags.some(t => t.toLowerCase().includes(kw)) ||
    d.region.toLowerCase().includes(kw)
  );
};

export const findHotelsByKeyword = (keyword) => {
  const kw = keyword.toLowerCase();
  return hotels.filter(h =>
    h.name.toLowerCase().includes(kw) ||
    h.region.toLowerCase().includes(kw) ||
    h.description.id.toLowerCase().includes(kw)
  );
};

export const findCulinaryByKeyword = (keyword) => {
  const kw = keyword.toLowerCase();
  return culinary.filter(c =>
    c.name.toLowerCase().includes(kw) ||
    c.region.toLowerCase().includes(kw) ||
    c.description.id.toLowerCase().includes(kw) ||
    c.tags.some(t => t.toLowerCase().includes(kw))
  );
};

// Get top destinations per category
export const getTopByCategory = (category, limit = 4) => {
  return destinations
    .filter(d => d.category === category)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

// Get all data for AI engine
export const getAllDataForAI = () => ({
  destinations,
  culinary,
  hotels,
  regions,
  categoryMap
});

export default {
  scoreRegionForCategories,
  getRecommendedRegions,
  getRecommendedDestinations,
  categoryMap,
  findDestinationsByKeyword,
  findHotelsByKeyword,
  findCulinaryByKeyword,
  getTopByCategory,
  getAllDataForAI
};
