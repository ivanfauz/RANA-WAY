import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, Users, ChevronRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import useSEO from '../hooks/useSEO';
import { trips } from '../data/trips';
import { regions } from '../data/regions';
import { formatPrice, formatRating } from '../utils/helpers';

const Trips = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Paket Trip',
    description: language === 'id' ? 'Paket trip wisata Sumatera Barat dengan pemandu, transportasi, dan akomodasi terpercaya.' : 'West Sumatra tour packages with trusted guides, transportation, and accommodation.',
  });

  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const types = ['standard', 'family', 'group', 'adventure'];

  const filtered = useMemo(() => {
    let result = trips;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.name.id.toLowerCase().includes(q) ||
        t.name.en.toLowerCase().includes(q) ||
        (t.region && t.region.toLowerCase().includes(q))
      );
    }
    if (selectedRegion) result = result.filter(t => t.regionId === selectedRegion);
    if (selectedType) result = result.filter(t => t.type === selectedType);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'price') result = [...result].sort((a, b) => a.price.standard - b.price.standard);
    else if (sortBy === 'duration') result = [...result].sort((a, b) => a.duration - b.duration);
    return result;
  }, [search, selectedRegion, selectedType, sortBy]);

  const typeLabels: Record<string, string> = {
    standard: language === 'id' ? 'Standard' : 'Standard',
    family: language === 'id' ? 'Keluarga' : 'Family',
    group: language === 'id' ? 'Grup' : 'Group',
    adventure: language === 'id' ? 'Petualangan' : 'Adventure',
  };

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'trips')}</h1>
          <p className="text-cream-300">
            {language === 'id' ? 'Paket perjalanan terkurasi untuk pengalaman terbaik di Sumatera Barat' : 'Curated trip packages for the best experience in West Sumatra'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-cream-200 p-5 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
              <label htmlFor="trips-search" className="sr-only">{language === 'id' ? 'Cari paket trip' : 'Search trips'}</label>
              <input id="trips-search" type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder={language === 'id' ? 'Cari paket trip...' : 'Search trip packages...'}
                className="input-field pl-10 py-2.5 text-sm" />
            </div>
            <label htmlFor="trips-region" className="sr-only">{language === 'id' ? 'Filter wilayah' : 'Filter region'}</label>
              <select id="trips-region" value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className="input-field py-2.5 text-sm">
              <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
              {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <label htmlFor="trips-type" className="sr-only">{language === 'id' ? 'Filter tipe trip' : 'Filter trip type'}</label>
              <select id="trips-type" value={selectedType} onChange={e => setSelectedType(e.target.value)} className="input-field py-2.5 text-sm">
              <option value="">{language === 'id' ? 'Semua Tipe' : 'All Types'}</option>
              {types.map(tp => <option key={tp} value={tp}>{typeLabels[tp]}</option>)}
            </select>
            <label htmlFor="trips-sort" className="sr-only">{language === 'id' ? 'Urutkan' : 'Sort by'}</label>
              <select id="trips-sort" value={sortBy} onChange={e => setSortBy(e.target.value)} className="input-field py-2.5 text-sm">
              <option value="rating">{t('common', 'rating')}</option>
              <option value="price">{t('common', 'price')}</option>
              <option value="duration">{language === 'id' ? 'Durasi' : 'Duration'}</option>
            </select>
          </div>
          {(search || selectedRegion || selectedType) && (
            <button onClick={() => { setSearch(''); setSelectedRegion(''); setSelectedType(''); }}
              className="flex items-center gap-1.5 text-sm text-red-500 hover:underline">
              <X size={13} /> {language === 'id' ? 'Hapus filter' : 'Clear filters'}
            </button>
          )}
        </div>

        <p className="text-sm text-gray-700 mb-6">{filtered.length} {language === 'id' ? 'paket trip ditemukan' : 'trip packages found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">✈️</div>
            <p className="text-gray-700">{t('common', 'noResults')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filtered.map(trip => (
              <Link key={trip.id} to={`/trips/${trip.id}`} className="card group overflow-hidden">
                <div className="aspect-video relative overflow-hidden bg-cream-200">
                  {trip.image ? (
                    <img src={trip.image} alt={trip.name[language]}
                      loading="lazy" decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-maroon/10">
                      <div className="text-center p-6">
                        <div className="text-5xl mb-2">✈️</div>
                        <div className="font-bold text-charcoal">{trip.name[language]}</div>
                        <div className="text-xs text-gray-700 mt-1">{trip.region}</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="badge bg-maroon text-white text-xs capitalize">{typeLabels[trip.type] || trip.type}</span>
                    {trip.guideIncluded && <span className="badge bg-gold-100 text-gold-800 text-xs">{language === 'id' ? 'Guide ✓' : 'Guide ✓'}</span>}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-charcoal group-hover:text-maroon transition-colors mb-1">{trip.name[language]}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-600 mb-3">
                    <MapPin size={11} /><span>{trip.region}</span>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2 mb-4">{trip.description[language]}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1.5"><Clock size={13} className="text-maroon" />{trip.duration} {t('trip', 'days')}/{trip.nights} {t('trip', 'nights')}</span>
                    <span className="flex items-center gap-1.5">⭐ {formatRating(trip.rating)} ({trip.reviewCount})</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-cream-100">
                    <div>
                      <div className="text-xs text-gray-600">{t('common', 'from')}</div>
                      <div className="font-bold text-maroon text-lg">{formatPrice(trip.price.standard)}</div>
                      <div className="text-xs text-gray-600">{t('trip', 'perPerson')}</div>
                    </div>
                    <span className="btn-primary text-sm py-2.5 px-5">
                      {language === 'id' ? 'Lihat Detail' : 'View Details'} <ChevronRight size={14} />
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

export default Trips;
