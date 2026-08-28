import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Search, X, Filter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { hotels } from '../data/hotels';
import { regions } from '../data/regions';
import { formatPrice, formatRating } from '../utils/helpers';

const Hotels = () => {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [familyOnly, setFamilyOnly] = useState(false);
  const [muslimOnly, setMuslimOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');

  const filtered = useMemo(() => {
    let result = hotels;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(h => h.name.toLowerCase().includes(q) || h.region.toLowerCase().includes(q));
    }
    if (selectedRegion) result = result.filter(h => h.regionId === selectedRegion);
    if (familyOnly) result = result.filter(h => h.familyFriendly);
    if (muslimOnly) result = result.filter(h => h.muslimFriendly);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'price') result = [...result].sort((a, b) => a.priceRange.min - b.priceRange.min);
    return result;
  }, [search, selectedRegion, familyOnly, muslimOnly, sortBy]);

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'hotels')}</h1>
          <p className="text-cream-300">
            {language === 'id' ? 'Temukan hotel terbaik untuk perjalananmu ke Sumatera Barat' : 'Find the best hotels for your West Sumatra journey'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-cream-200 p-5 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder={language === 'id' ? 'Cari hotel...' : 'Search hotels...'}
                className="input-field pl-10 py-2.5 text-sm" />
            </div>
            <select value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)}
              className="input-field py-2.5 text-sm">
              <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
              {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="input-field py-2.5 text-sm">
              <option value="rating">{t('common', 'rating')}</option>
              <option value="price">{t('common', 'price')}</option>
            </select>
            <div className="flex gap-2">
              <button onClick={() => setFamilyOnly(!familyOnly)}
                className={`flex-1 py-2.5 px-3 rounded border text-sm font-medium transition-all ${familyOnly ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                👨‍👩‍👧 {language === 'id' ? 'Keluarga' : 'Family'}
              </button>
              <button onClick={() => setMuslimOnly(!muslimOnly)}
                className={`flex-1 py-2.5 px-3 rounded border text-sm font-medium transition-all ${muslimOnly ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                🕌 {language === 'id' ? 'Muslim' : 'Muslim'}
              </button>
            </div>
          </div>
          {(search || selectedRegion || familyOnly || muslimOnly) && (
            <button onClick={() => { setSearch(''); setSelectedRegion(''); setFamilyOnly(false); setMuslimOnly(false); }}
              className="flex items-center gap-1.5 text-sm text-red-500 hover:underline">
              <X size={13} /> {language === 'id' ? 'Hapus semua filter' : 'Clear all filters'}
            </button>
          )}
        </div>

        <p className="text-sm text-gray-500 mb-6">{filtered.length} {language === 'id' ? 'hotel ditemukan' : 'hotels found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🏨</div>
            <p className="text-gray-500 font-medium">{t('common', 'noResults')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(hotel => (
              <Link key={hotel.id} to={`/hotels/${hotel.id}`} className="card group">
                <div className="aspect-video relative overflow-hidden bg-cream-200">
                  {hotel.image ? (
                    <img src={hotel.image} alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                      <div className="text-center p-4">
                        <div className="text-5xl mb-2">🏨</div>
                        <div className="text-xs text-charcoal/50 font-medium">{hotel.name}</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {hotel.muslimFriendly && <span className="badge bg-green-100 text-green-700 text-xs">🕌 Halal</span>}
                    {hotel.familyFriendly && <span className="badge bg-blue-100 text-blue-700 text-xs">👨‍👩‍👧</span>}
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="badge bg-gold/20 text-gold-700 text-xs font-bold">{hotel.stars}★</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-charcoal group-hover:text-maroon transition-colors">{hotel.name}</h3>
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <MapPin size={11} /><span>{hotel.region}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">{hotel.description[language]}</p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {hotel.amenities.slice(0, 3).map(a => (
                      <span key={a} className="tag text-xs">{a}</span>
                    ))}
                    {hotel.amenities.length > 3 && (
                      <span className="tag text-xs">+{hotel.amenities.length - 3}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-cream-100">
                    <div>
                      <div className="text-xs text-gray-400">{t('common', 'from')}</div>
                      <div className="font-bold text-maroon">{formatPrice(hotel.priceRange.min)}</div>
                      <div className="text-xs text-gray-400">{t('common', 'perNight')}</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <Star size={12} className="text-gold fill-current" />
                        <span className="font-semibold text-sm">{formatRating(hotel.rating)}</span>
                      </div>
                      <div className="text-xs text-gray-400">({hotel.reviewCount})</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className="btn-primary w-full justify-center text-sm py-2.5">
                      {t('booking', 'bookNow')}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;
