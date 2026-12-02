import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Star, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { hotels } from '../data/hotels';
import { regions } from '../data/regions';
import { formatPrice, formatRating } from '../utils/helpers';
import SmartImage from '../components/ui/SmartImage';
import { Pagination, BackToTop } from '../components/ui/Pagination';
import useSEO from '../hooks/useSEO';

const PAGE_SIZE = 9;

const Hotels = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: t('nav', 'hotels'),
    description:
      language === 'id'
        ? 'Temukan hotel terbaik di Sumatera Barat — dari Padang hingga Bukittinggi. Filter hotel ramah keluarga dan ramah Muslim.'
        : 'Find the best hotels in West Sumatra — from Padang to Bukittinggi. Filter family-friendly and Muslim-friendly hotels.',
  });

  // Filter state lives in the URL — shareable, Back-button friendly
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const selectedRegion = searchParams.get('wilayah') ?? '';
  const familyOnly = searchParams.get('keluarga') === '1';
  const muslimOnly = searchParams.get('muslim') === '1';
  const sortBy = searchParams.get('urut') ?? 'rating';

  const setParam = (key: string, value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });
  };

  const activeFilters = [
    ...(search ? [{ key: 'search', label: search }] : []),
    ...(selectedRegion ? [{ key: 'wilayah', label: regions.find(r => r.id === selectedRegion)?.name ?? selectedRegion }] : []),
    ...(familyOnly ? [{ key: 'keluarga', label: language === 'id' ? 'Keluarga' : 'Family' }] : []),
    ...(muslimOnly ? [{ key: 'muslim', label: language === 'id' ? 'Muslim' : 'Muslim' }] : []),
  ];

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

  const [page, setPage] = React.useState(1);

  // Reset page when filters change
  React.useEffect(() => { setPage(1); }, [search, selectedRegion, familyOnly, muslimOnly, sortBy]);

  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearAll = () => setSearchParams({}, { replace: true });

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" aria-hidden="true" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'hotels')}</h1>
          <p className="text-cream-300">
            {language === 'id' ? 'Temukan hotel terbaik untuk perjalananmu ke Sumatera Barat' : 'Find the best hotels for your West Sumatra journey'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters — labeled, aria-pressed toggles (WCAG 1.3.1 / 4.1.2) */}
        <div className="bg-white rounded-xl border border-cream-200 p-5 mb-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <label htmlFor="hotel-search" className="sr-only">{language === 'id' ? 'Cari hotel' : 'Search hotels'}</label>
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" aria-hidden="true" />
              <input id="hotel-search" type="text" value={search} onChange={e => setParam('search', e.target.value)}
                placeholder={language === 'id' ? 'Cari hotel...' : 'Search hotels...'}
                className="input-field pl-10 py-2.5 text-sm" />
            </div>
            <div>
              <label htmlFor="hotel-region" className="sr-only">{language === 'id' ? 'Filter wilayah' : 'Filter by region'}</label>
              <select id="hotel-region" value={selectedRegion} onChange={e => setParam('wilayah', e.target.value)}
                className="input-field py-2.5 text-sm">
                <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
                {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="hotel-sort" className="sr-only">{language === 'id' ? 'Urutkan berdasarkan' : 'Sort by'}</label>
              <select id="hotel-sort" value={sortBy} onChange={e => setParam('urut', e.target.value)}
                className="input-field py-2.5 text-sm">
                <option value="rating">{language === 'id' ? 'Urutkan: Rating tertinggi' : 'Sort: Highest rating'}</option>
                <option value="price">{language === 'id' ? 'Urutkan: Harga termurah' : 'Sort: Lowest price'}</option>
              </select>
            </div>
            <div className="flex gap-2" role="group" aria-label={language === 'id' ? 'Filter fasilitas' : 'Facility filters'}>
              <button onClick={() => setParam('keluarga', familyOnly ? '' : '1')}
                aria-pressed={familyOnly}
                className={`flex-1 min-h-11 py-2.5 px-3 rounded border text-sm font-medium transition-all ${familyOnly ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                {language === 'id' ? 'Keluarga' : 'Family'}
              </button>
              <button onClick={() => setParam('muslim', muslimOnly ? '' : '1')}
                aria-pressed={muslimOnly}
                className={`flex-1 min-h-11 py-2.5 px-3 rounded border text-sm font-medium transition-all ${muslimOnly ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                {language === 'id' ? 'Muslim' : 'Muslim'}
              </button>
            </div>
          </div>
          {activeFilters.length > 0 && (
            <button onClick={clearAll}
              className="flex items-center gap-1.5 min-h-11 text-sm text-red-700 hover:underline">
              <X size={13} aria-hidden="true" /> {language === 'id' ? 'Hapus semua filter' : 'Clear all filters'}
            </button>
          )}
        </div>

        {/* Active filter chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-4" aria-label={language === 'id' ? 'Filter aktif' : 'Active filters'}>
            {activeFilters.map(f => (
              <button key={f.key} type="button"
                onClick={() => setParam(f.key, '')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-11 rounded-full bg-maroon text-white text-sm font-medium hover:bg-maroon-700 transition-colors"
                aria-label={`${language === 'id' ? 'Hapus filter' : 'Remove filter'}: ${f.label}`}>
                {f.label}
                <X size={13} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        <p className="text-sm text-gray-600 mb-6" aria-live="polite">{filtered.length} {language === 'id' ? 'hotel ditemukan' : 'hotels found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20" role="status">
            <div className="text-5xl mb-4" aria-hidden="true">🏨</div>
            <p className="text-gray-700 font-medium">{t('common', 'noResults')}</p>
            <p className="text-gray-600 text-sm mt-1">{t('common', 'tryAnotherFilter')}</p>
            <button onClick={clearAll} className="btn-outline mt-6 text-sm">
              {language === 'id' ? 'Hapus semua filter' : 'Clear all filters'}
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageItems.map(hotel => (
              <Link key={hotel.id} to={`/hotels/${hotel.id}`} className="card group">
                <div className="aspect-video relative overflow-hidden bg-cream-200">
                  {hotel.image ? (
                    <SmartImage src={hotel.image} alt=""
                      ratio="16/9"
                      width={800}
                      height={450}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                      <div className="text-center p-4">
                        <div className="text-5xl mb-2" aria-hidden="true">🏨</div>
                        <div className="text-xs text-charcoal/60 font-medium">{hotel.name}</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {hotel.muslimFriendly && <span className="badge bg-white/90 text-green-800 text-xs shadow-sm">🕌 Halal</span>}
                    {hotel.familyFriendly && <span className="badge bg-white/90 text-blue-800 text-xs shadow-sm">👨‍👩‍👧</span>}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/40 rounded">
                    <span className="badge bg-transparent text-white text-xs font-bold">{hotel.stars}★</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-charcoal group-hover:text-maroon transition-colors">{hotel.name}</h3>
                  <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
                    <MapPin size={12} aria-hidden="true" /><span>{hotel.region}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{hotel.description[language]}</p>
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
                      <div className="text-sm text-gray-600">{t('common', 'from')}</div>
                      <div className="font-bold text-maroon">{formatPrice(hotel.priceRange.min)}</div>
                      <div className="text-sm text-gray-600">{t('common', 'perNight')}</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <Star size={12} className="text-gold-600 fill-current" aria-hidden="true" />
                        <span className="font-semibold text-sm">{formatRating(hotel.rating)}</span>
                      </div>
                      <div className="text-sm text-gray-600">({hotel.reviewCount})</div>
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

        <Pagination totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      </div>
      <BackToTop />
    </div>
  );
};

export default Hotels;
