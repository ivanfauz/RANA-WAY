import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Star, Search, X, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { destinations } from '../data/destinations';
import { regions } from '../data/regions';
import { formatRating, getCategoryColors, getCategoryIcon } from '../utils/helpers';
import SmartImage from '../components/ui/SmartImage';
import { Pagination, BackToTop } from '../components/ui/Pagination';
import useSEO from '../hooks/useSEO';

const PAGE_SIZE = 12;

const Destinations = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: t('nav', 'destinations'),
    description:
      language === 'id'
        ? 'Temukan destinasi wisata terbaik Sumatera Barat: danau, lembah, gunung, dan situs budaya Minangkabau. Filter berdasarkan wilayah dan kategori.'
        : 'Discover the best tourist destinations in West Sumatra: lakes, valleys, mountains, and Minangkabau cultural sites. Filter by region and category.',
  });

  // Filter state lives in the URL — shareable, Back-button friendly
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const selectedRegion = searchParams.get('wilayah') ?? '';
  const selectedCategory = searchParams.get('kategori') ?? '';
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
    ...(search ? [{ key: 'search', value: search, label: search }] : []),
    ...(selectedRegion ? [{ key: 'wilayah', value: selectedRegion, label: regions.find(r => r.id === selectedRegion)?.name ?? selectedRegion }] : []),
    ...(selectedCategory ? [{ key: 'kategori', value: selectedCategory, label: t('categories', selectedCategory) }] : []),
  ];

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

  const [page, setPage] = React.useState(1);

  // Reset page when filters change
  React.useEffect(() => { setPage(1); }, [search, selectedRegion, selectedCategory, sortBy]);

  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // JSON-LD ItemList of destinations for rich results
  React.useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: filtered.slice(0, 12).map((d, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'TouristAttraction',
          name: d.name,
          description: d.description[language],
          address: { '@type': 'PostalAddress', addressRegion: d.region, addressCountry: 'ID' },
        },
      })),
    };
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, [filtered, language]);

  const clearAll = () => setSearchParams({}, { replace: true });

  const categoryLabel = (c: string) => {
    try { return t('categories', c); } catch { return c; }
  };

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" aria-hidden="true" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'destinations')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Temukan destinasi wisata terbaik Sumatera Barat' : 'Discover the best tourist destinations in West Sumatra'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters — all labeled programmatically (WCAG 1.3.1 / 3.3.2) */}
        <form role="search" className="flex flex-wrap gap-3 mb-4" onSubmit={(e) => e.preventDefault()}>
          <div className="relative flex-1 min-w-48">
            <label htmlFor="dest-search" className="sr-only">{language === 'id' ? 'Cari destinasi' : 'Search destinations'}</label>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" aria-hidden="true" />
            <input id="dest-search" type="text" value={search} onChange={e => setParam('search', e.target.value)}
              placeholder={language === 'id' ? 'Cari destinasi...' : 'Search destinations...'}
              className="input-field pl-10 py-2.5 text-sm" />
          </div>
          <div>
            <label htmlFor="dest-region" className="sr-only">{language === 'id' ? 'Filter wilayah' : 'Filter by region'}</label>
            <select id="dest-region" value={selectedRegion} onChange={e => setParam('wilayah', e.target.value)}
              className="input-field py-2.5 text-sm min-w-40">
              <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
              {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="dest-category" className="sr-only">{language === 'id' ? 'Filter kategori' : 'Filter by category'}</label>
            <select id="dest-category" value={selectedCategory} onChange={e => setParam('kategori', e.target.value)}
              className="input-field py-2.5 text-sm min-w-36">
              <option value="">{language === 'id' ? 'Semua Kategori' : 'All Categories'}</option>
              {categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="dest-sort" className="sr-only">{language === 'id' ? 'Urutkan berdasarkan' : 'Sort by'}</label>
            <select id="dest-sort" value={sortBy} onChange={e => setParam('urut', e.target.value)}
              className="input-field py-2.5 text-sm min-w-32">
              <option value="rating">{language === 'id' ? 'Urutkan: Rating tertinggi' : 'Sort: Highest rating'}</option>
              <option value="name">{language === 'id' ? 'Urutkan: Nama (A-Z)' : 'Sort: Name (A-Z)'}</option>
            </select>
          </div>
          {activeFilters.length > 0 && (
            <button type="button" onClick={clearAll}
              className="flex items-center gap-1.5 px-3 py-2.5 min-h-11 text-sm text-red-700 border border-red-300 rounded hover:bg-red-50">
              <X size={14} aria-hidden="true" /> {language === 'id' ? 'Hapus semua filter' : 'Clear all filters'}
            </button>
          )}
        </form>

        {/* Active filter chips — removable (Nielsen #6) */}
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

        <p className="text-sm text-gray-600 mb-6" aria-live="polite">{filtered.length} {language === 'id' ? 'destinasi ditemukan' : 'destinations found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20" role="status">
            <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
            <p className="text-gray-700 font-medium">{t('common', 'noResults')}</p>
            <p className="text-gray-600 text-sm mt-1">{t('common', 'tryAnotherFilter')}</p>
            <button onClick={clearAll} className="btn-outline mt-6 text-sm">
              {language === 'id' ? 'Hapus semua filter' : 'Clear all filters'}
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {pageItems.map(dest => {
              const colors = getCategoryColors(dest.category);
              return (
                <Link key={dest.id} to={`/destinations/${dest.id}`} className="card group">
                  <div className="aspect-[4/3] relative overflow-hidden bg-cream-200">
                    {dest.image ? (
                      <SmartImage src={dest.image} alt=""
                        ratio="4/3"
                        width={800}
                        height={600}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                        <div className="text-center p-4">
                          <div className="text-5xl mb-2" aria-hidden="true">{getCategoryIcon(dest.category)}</div>
                          <div className="text-xs text-charcoal/60 font-medium">{dest.name}</div>
                        </div>
                      </div>
                    )}
                    <span className={`absolute top-3 left-3 badge text-xs ${colors.bg} ${colors.text}`}>{categoryLabel(dest.category)}</span>
                    {dest.muslimFriendly && (
                      <span className="absolute top-3 right-3 badge bg-white/90 text-green-800 text-xs shadow-sm">🕌 Muslim friendly</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{dest.name}</h3>
                    <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
                      <MapPin size={12} aria-hidden="true" /><span className="line-clamp-1">{dest.region}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{dest.description[language]}</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-cream-100">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-gold-600 fill-current" aria-hidden="true" />
                        <span className="text-sm font-semibold">{formatRating(dest.rating)}</span>
                        <span className="text-sm text-gray-600">({dest.reviewCount})</span>
                      </div>
                      <ChevronRight size={14} className="text-maroon group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <Pagination totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      </div>
      <BackToTop />
    </div>
  );
};

export default Destinations;
