import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [activeWeatherAlert, setActiveWeatherAlert] = useState(null);
  const [plannerData, setPlannerData] = useState({
    destination: '',
    destinationRegionId: null,
    days: 3,
    adults: 2,
    kids: 0,
    interests: [],
    budget: 'medium',
    accommodation: 'hotel',
    transportation: 'private',
    tripDate: '',
    departureTime: '08:00',
    itinerary: null
  });
  const [reviews, setReviews] = useState(() => {
    try {
      const stored = localStorage.getItem('ranaWayReviews');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const toggleCategory = useCallback((category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedRegion(null);
    setSearchQuery('');
  }, []);

  const updatePlannerData = useCallback((updates) => {
    setPlannerData(prev => ({ ...prev, ...updates }));
  }, []);

  const addReview = useCallback((itemId, review) => {
    const newReview = {
      id: Date.now().toString(),
      ...review,
      date: new Date().toISOString(),
      author: review.author || 'Wisatawan'
    };

    setReviews(prev => {
      const updated = {
        ...prev,
        [itemId]: [newReview, ...(prev[itemId] || [])]
      };
      try {
        localStorage.setItem('ranaWayReviews', JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not save reviews to localStorage:', e);
      }
      return updated;
    });
  }, []);

  const getReviewsForItem = useCallback((itemId) => {
    return reviews[itemId] || [];
  }, [reviews]);

  const getAverageRating = useCallback((itemId, baseRating = 0) => {
    const itemReviews = reviews[itemId] || [];
    if (itemReviews.length === 0) return baseRating;
    const userAvg = itemReviews.reduce((sum, r) => sum + (r.rating || 0), 0) / itemReviews.length;
    if (baseRating > 0) {
      return ((baseRating + userAvg) / 2).toFixed(1);
    }
    return userAvg.toFixed(1);
  }, [reviews]);

  const getTotalReviewCount = useCallback((itemId, baseCount = 0) => {
    const itemReviews = reviews[itemId] || [];
    return baseCount + itemReviews.length;
  }, [reviews]);

  return (
    <AppContext.Provider value={{
      searchQuery,
      setSearchQuery,
      selectedRegion,
      setSelectedRegion,
      selectedCategories,
      setSelectedCategories,
      toggleCategory,
      clearFilters,
      activeWeatherAlert,
      setActiveWeatherAlert,
      plannerData,
      updatePlannerData,
      reviews,
      addReview,
      getReviewsForItem,
      getAverageRating,
      getTotalReviewCount
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default AppContext;
