import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { culinary } from '../data/culinary';
import { regions } from '../data/regions';
import { formatPrice, formatRating } from '../utils/helpers';
import { Pagination, BackToTop } from '../components/ui/Pagination';

const PAGE_SIZE = 12;

const Culinary = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Kuliner Halal',
    description: language === 'id' ? 'Kuliner halal khas Minang: rendang, sate padang, nasi kapau, dan masakan Padang autentik.' : 'Authentic Minang halal cuisine: rendang, sate padang, nasi kapau, and traditional Padang dishes.',
  });

  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [halalOnly, setHalalOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');

  const filtered = useMemo(() => {
    let result = culinary;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q));
    }
    if (selectedRegion) result = result.filter(c => c.regionId === selectedRegion);
    if (halalOnly) result = result.filter(c => c.halal);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'price') result = [...result].sort((a, b) => a.priceRange.min - b.priceRange.min);
    return result;
  }, [search, selectedRegion, halalOnly, sortBy]);

  const [page, setPage] = useState(1);
  useEffect(() => { setPage(1); }, [search, selectedRegion, halalOnly, sortBy]);
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const typeLabels: Record<string, string> = {
    restaurant: language === 'id' ? 'Restoran' : 'Restaurant',
    'food-stall': language === 'id' ? 'Warung' : 'Food Stall',
    snack: language === 'id' ? 'Camilan' : 'Snack',
    beverage: language === 'id' ? 'Minuman' : 'Beverage',
  };

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'culinary')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Kelezatan autentik kuliner Minangkabau yang legendaris' : 'Authentic flavors of legendary Minangkabau cuisine'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-cream-200 p-5 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder={language === 'id' ? 'Cari kuliner...' : 'Search culinary...'}
                className="input-field pl-10 py-2.5 text-sm" />
            </div>
            <select value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className="input-field py-2.5 text-sm">
              <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
              {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="input-field py-2.5 text-sm">
              <option value="rating">{t('common', 'rating')}</option>
              <option value="price">{t('common', 'price')}</option>
            </select>
            <button onClick={() => setHalalOnly(!halalOnly)}
              className={`py-2.5 px-4 rounded border text-sm font-medium transition-all ${halalOnly ? 'bg-green-600 border-green-600 text-white' : 'border-cream-300 text-charcoal hover:border-green-500'}`}>
              🕌 {language === 'id' ? 'Halal Saja' : 'Halal Only'}
            </button>
          </div>
          {(search || selectedRegion || halalOnly) && (
            <button onClick={() => { setSearch(''); setSelectedRegion(''); setHalalOnly(false); }}
              className="flex items-center gap-1.5 text-sm text-red-500 hover:underline">
              <X size={13} /> {language === 'id' ? 'Hapus filter' : 'Clear filters'}
            </button>
          )}
        </div>

        <p className="text-sm text-gray-700 mb-6">{filtered.length} {language === 'id' ? 'kuliner ditemukan' : 'culinary found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🍛</div>
            <p className="text-gray-700">{t('common', 'noResults')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {pageItems.map(item => (
              <div key={item.id} className="card group">
                <div className="aspect-video relative overflow-hidden bg-cream-200">
                  {item.image ? (
                    <img src={item.image} alt={item.name}
                      loading="lazy" decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-50 to-cream-200">
                      <div className="text-center p-4">
                        <div className="text-5xl mb-2">🍛</div>
                        <div className="text-xs text-charcoal/50 font-medium">{item.name}</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {item.halal && <span className="badge bg-green-100 text-green-700 text-xs">🕌 Halal</span>}
                  </div>
                  {item.type && (
                    <div className="absolute top-3 right-3">
                      <span className="badge bg-orange-100 text-orange-800 text-xs">{typeLabels[item.type] || item.type}</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{item.name}</h3>
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                    <MapPin size={11} /><span className="line-clamp-1">{item.region}</span>
                  </div>
                  <p className="text-xs text-gray-700 mt-2 line-clamp-2">{item.description[language]}</p>
                  {item.address && (
                    <p className="text-xs text-gray-600 mt-1 line-clamp-1">📍 {item.address}</p>
                  )}
                  {item.openHours && (
                    <p className="text-xs text-gray-600 mt-0.5">🕐 {item.openHours}</p>
                  )}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-cream-100">
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-gold fill-current" />
                      <span className="text-xs font-semibold">{formatRating(item.rating)}</span>
                      <span className="text-xs text-gray-600">({item.reviewCount})</span>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-700">
                        {formatPrice(item.priceRange.min)} – {formatPrice(item.priceRange.max)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      </div>
      <BackToTop />
    </div>
  );
};

export default Culinary;
