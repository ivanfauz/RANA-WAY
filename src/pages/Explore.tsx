import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Star, Filter, Search, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useApp } from '../context/AppContext';
import { destinations } from '../data/destinations';
import { regions } from '../data/regions';
import { categoryMap, getRecommendedRegions } from '../data/recommendations';
import { formatRating, getCategoryColors, getCategoryIcon } from '../utils/helpers';

const Explore = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Jelajahi',
    description: language === 'id' ? 'Jelajahi destinasi, kuliner, hotel, dan paket trip Sumatera Barat berdasarkan minat dan wilayah.' : 'Explore destinations, cuisine, hotels, and trip packages in West Sumatra by interest and region.',
  });

  const { selectedCategories, toggleCategory, clearFilters } = useApp();
  const [searchParams] = useSearchParams();
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || null);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [view, setView] = useState('regions'); // 'regions' | 'destinations'

  const initialCategory = searchParams.get('category');

  const recommendedRegions = useMemo(() =>
    getRecommendedRegions(selectedCategories.length > 0 ? selectedCategories : (initialCategory ? [initialCategory] : []), 19),
    [selectedCategories, initialCategory]
  );

  const filteredDestinations = useMemo(() => {
    let result = destinations;
    if (selectedRegion) result = result.filter(d => d.regionId === selectedRegion);
    if (selectedCategories.length > 0) result = result.filter(d => selectedCategories.includes(d.category));
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.description[language]?.toLowerCase().includes(q)
      );
    }
    return result.sort((a, b) => b.rating - a.rating);
  }, [selectedRegion, selectedCategories, searchQuery, language]);

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('explore', 'title')}</h1>
          <p className="text-cream-300">{t('explore', 'subtitle')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">
            {t('explore', 'selectCategories')}
          </h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(categoryMap).map(([key, cat]) => {
              const isActive = selectedCategories.includes(key) || initialCategory === key;
              const colors = getCategoryColors(key);
              return (
                <button key={key}
                  onClick={() => toggleCategory(key)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-all duration-200
                    ${isActive ? `${colors.active} border-transparent shadow-sm` : `${colors.bg} ${colors.text} ${colors.border} hover:shadow-sm`}`}>
                  <span>{cat.icon}</span>
                  <span>{cat[language] || cat.id}</span>
                </button>
              );
            })}
            {selectedCategories.length > 0 && (
              <button onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 text-gray-700 text-sm hover:border-red-300 hover:text-red-500 transition-colors">
                <X size={14} /> {t('common', 'cancel')}
              </button>
            )}
          </div>
          {selectedCategories.length > 0 && (
            <p className="text-sm text-gray-700 mt-3">{t('explore', 'selectCategoriesHint')}</p>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
          <label htmlFor="explore-search" className="sr-only">{t('nav', 'search')}</label>
          <input id="explore-search" type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('nav', 'search')}
            className="input-field pl-12 py-3 text-base" />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex gap-2 mb-8">
          <button onClick={() => setView('regions')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'regions' ? 'bg-maroon text-white' : 'bg-cream text-charcoal hover:bg-cream-200'}`}>
            {language === 'id' ? 'Berdasarkan Wilayah' : 'By Region'}
          </button>
          <button onClick={() => setView('destinations')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'destinations' ? 'bg-maroon text-white' : 'bg-cream text-charcoal hover:bg-cream-200'}`}>
            {language === 'id' ? 'Semua Destinasi' : 'All Destinations'}
          </button>
        </div>

        {/* Regions View */}
        {view === 'regions' && (
          <div>
            <h2 className="text-xl font-bold text-charcoal mb-6">
              {selectedCategories.length > 0 ? t('explore', 'recommendedAreas') : t('explore', 'allRegions')}
            </h2>
            {recommendedRegions.length === 0 ? (
              <div className="text-center py-16 text-gray-700">
                <div className="text-5xl mb-4">🗺️</div>
                <p>{t('common', 'noResults')}</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {recommendedRegions.map(region => {
                  const regionDests = destinations.filter(d => d.regionId === region.id);
                  return (
                    <div key={region.id}
                      onClick={() => { setSelectedRegion(region.id); setView('destinations'); }}
                      className="card cursor-pointer group p-0 overflow-hidden border border-cream-200 hover:border-maroon/30">
                      <div className="bg-gradient-to-br from-maroon/5 to-gold/5 p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <span className="text-xs font-medium text-maroon uppercase tracking-wider">{region.type}</span>
                            <h3 className="font-bold text-charcoal mt-0.5 group-hover:text-maroon transition-colors">{region.name}</h3>
                          </div>
                          {region.score > 0 && (
                            <span className="bg-gold-100 text-gold-800 text-xs font-bold px-2 py-1 rounded">
                              {Math.round(region.score / 10)} ✓
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-2 mb-4">{region.description[language]}</p>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {region.categories.map(cat => {
                            const colors = getCategoryColors(cat);
                            const isSelected = selectedCategories.includes(cat);
                            return (
                              <span key={cat} className={`text-xs px-2 py-0.5 rounded-full ${isSelected ? `${colors.active}` : `${colors.bg} ${colors.text}`}`}>
                                {getCategoryIcon(cat)} {cat}
                              </span>
                            );
                          })}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600">{regionDests.length} {language === 'id' ? 'destinasi' : 'destinations'}</span>
                          <span className="text-maroon text-sm font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            {language === 'id' ? 'Jelajahi' : 'Explore'} <ChevronRight size={14} />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Destinations View */}
        {view === 'destinations' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-charcoal">
                  {selectedRegion ? regions.find(r => r.id === selectedRegion)?.name : (language === 'id' ? 'Semua Destinasi' : 'All Destinations')}
                </h2>
                <span className="text-sm text-gray-600">({filteredDestinations.length})</span>
              </div>
              {selectedRegion && (
                <button onClick={() => setSelectedRegion(null)} className="text-sm text-maroon hover:underline flex items-center gap-1">
                  <X size={13} /> {language === 'id' ? 'Hapus Filter' : 'Clear Filter'}
                </button>
              )}
            </div>

            {filteredDestinations.length === 0 ? (
              <div className="text-center py-16 text-gray-700">
                <div className="text-5xl mb-4">🔍</div>
                <p className="font-medium mb-2">{t('common', 'noResults')}</p>
                <p className="text-sm">{t('common', 'tryAnotherFilter')}</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredDestinations.map(dest => (
                  <Link key={dest.id} to={`/destinations/${dest.id}`} className="card group">
                    <div className="aspect-[4/3] relative overflow-hidden bg-cream-200">
                      {dest.image ? (
                        <img src={dest.image} alt={dest.name}
                          loading="lazy" decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                          <div className="text-center p-4">
                            <div className="text-4xl mb-2">{getCategoryIcon(dest.category)}</div>
                            <div className="text-xs text-charcoal/50">{dest.name}</div>
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className={`absolute top-3 left-3 badge text-xs ${getCategoryColors(dest.category).bg} ${getCategoryColors(dest.category).text}`}>
                        {dest.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-charcoal group-hover:text-maroon transition-colors text-sm line-clamp-1">{dest.name}</h3>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                        <MapPin size={11} />
                        <span className="line-clamp-1">{dest.region}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Star size={11} className="text-gold fill-current" />
                          <span className="text-xs font-semibold">{formatRating(dest.rating)}</span>
                          <span className="text-xs text-gray-600">({dest.reviewCount})</span>
                        </div>
                        <ChevronRight size={14} className="text-maroon group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
