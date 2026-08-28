import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Filter, Search, X, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { destinations } from '../data/destinations';
import { regions } from '../data/regions';
import { formatRating, getCategoryColors, getCategoryIcon } from '../utils/helpers';

const Destinations = () => {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const categories = ['nature', 'culture', 'adventure', 'experience'];

  const filtered = useMemo(() => {
    let result = destinations;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(d => d.name.toLowerCase().includes(q) || d.region.toLowerCase().includes(q));
    }
    if (selectedRegion) result = result.filter(d => d.regionId === selectedRegion);
    if (selectedCategory) result = result.filter(d => d.category === selectedCategory);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [search, selectedRegion, selectedCategory, sortBy]);

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'destinations')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Temukan destinasi wisata terbaik Sumatera Barat' : 'Discover the best tourist destinations in West Sumatra'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder={language === 'id' ? 'Cari destinasi...' : 'Search destinations...'}
              className="input-field pl-10 py-2.5 text-sm" />
          </div>
          <select value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)}
            className="input-field py-2.5 text-sm min-w-40">
            <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
            {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
            className="input-field py-2.5 text-sm min-w-36">
            <option value="">{language === 'id' ? 'Semua Kategori' : 'All Categories'}</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="input-field py-2.5 text-sm min-w-32">
            <option value="rating">{t('common', 'rating')}</option>
            <option value="name">{language === 'id' ? 'Nama' : 'Name'}</option>
          </select>
          {(search || selectedRegion || selectedCategory) && (
            <button onClick={() => { setSearch(''); setSelectedRegion(''); setSelectedCategory(''); }}
              className="flex items-center gap-1.5 px-3 py-2.5 text-sm text-red-500 border border-red-200 rounded hover:bg-red-50">
              <X size={14} /> {t('common', 'cancel')}
            </button>
          )}
        </div>

        <div className="text-sm text-gray-500 mb-6">{filtered.length} {language === 'id' ? 'destinasi ditemukan' : 'destinations found'}</div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 font-medium">{t('common', 'noResults')}</p>
            <p className="text-gray-400 text-sm mt-1">{t('common', 'tryAnotherFilter')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(dest => {
              const colors = getCategoryColors(dest.category);
              return (
                <Link key={dest.id} to={`/destinations/${dest.id}`} className="card group">
                  <div className="aspect-[4/3] relative overflow-hidden bg-cream-200">
                    {dest.image ? (
                      <img src={dest.image} alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                        <div className="text-center p-4">
                          <div className="text-5xl mb-2">{getCategoryIcon(dest.category)}</div>
                          <div className="text-xs text-charcoal/50 font-medium">{dest.name}</div>
                        </div>
                      </div>
                    )}
                    <span className={`absolute top-3 left-3 badge text-xs ${colors.bg} ${colors.text}`}>{dest.category}</span>
                    {dest.muslimFriendly && (
                      <span className="absolute top-3 right-3 badge bg-green-100 text-green-700 text-xs">🕌</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{dest.name}</h3>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                      <MapPin size={11} /><span className="line-clamp-1">{dest.region}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{dest.description[language]}</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-cream-100">
                      <div className="flex items-center gap-1">
                        <Star size={11} className="text-gold fill-current" />
                        <span className="text-xs font-semibold">{formatRating(dest.rating)}</span>
                        <span className="text-xs text-gray-400">({dest.reviewCount})</span>
                      </div>
                      <ChevronRight size={14} className="text-maroon group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
