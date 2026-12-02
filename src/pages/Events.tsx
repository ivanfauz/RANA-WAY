import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { events } from '../data/events';
import { regions } from '../data/regions';

const Events = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Event & Tradisi',
    description: language === 'id' ? 'Event budaya dan tradisi Minangkabau: Pacu Jawi, Tabuik, Maulid Nabi, dan festival lainnya.' : 'Minangkabau cultural events and traditions: Pacu Jawi, Tabuik, Maulid Nabi, and festivals.',
  });

  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [islamicOnly, setIslamicOnly] = useState(false);

  const filtered = events.filter(e => {
    const q = search.toLowerCase();
    const matchSearch = !search || e.name[language as 'id' | 'en'].toLowerCase().includes(q) || (e.region && e.region.toLowerCase().includes(q));
    const matchRegion = !selectedRegion || e.regionId === selectedRegion;
    const matchIslamic = !islamicOnly || e.isIslamic;
    return matchSearch && matchRegion && matchIslamic;
  });

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('nav', 'events')}</h1>
          <p className="text-cream-300">
            {language === 'id' ? 'Festival dan event budaya Sumatera Barat sepanjang tahun' : 'West Sumatra cultural festivals and events throughout the year'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
            <label htmlFor="events-search" className="sr-only">{language === 'id' ? 'Cari event' : 'Search events'}</label>
              <input id="events-search" type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder={language === 'id' ? 'Cari event...' : 'Search events...'}
              className="input-field pl-10 py-2.5 text-sm" />
          </div>
          <label htmlFor="events-region" className="sr-only">{language === 'id' ? 'Filter wilayah' : 'Filter region'}</label>
            <select id="events-region" value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className="input-field py-2.5 text-sm min-w-40">
            <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
            {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <button onClick={() => setIslamicOnly(!islamicOnly)}
            className={`py-2.5 px-4 rounded border text-sm font-medium transition-all ${islamicOnly ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
            🌙 {language === 'id' ? 'Event Islam' : 'Islamic Events'}
          </button>
          {(search || selectedRegion || islamicOnly) && (
            <button onClick={() => { setSearch(''); setSelectedRegion(''); setIslamicOnly(false); }}
              className="flex items-center gap-1.5 text-sm text-red-500 border border-red-200 rounded px-3 hover:bg-red-50">
              <X size={13} /> {t('common', 'cancel')}
            </button>
          )}
        </div>

        <p className="text-sm text-gray-700 mb-6">{filtered.length} {language === 'id' ? 'event ditemukan' : 'events found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🎭</div>
            <p className="text-gray-700">{t('common', 'noResults')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(event => (
              <div key={event.id} className="card group p-0 overflow-hidden hover:border-gold border border-cream-200">
                <div className="aspect-video relative overflow-hidden bg-cream-200">
                  {event.image ? (
                    <img src={event.image} alt={event.name[language as 'id' | 'en']}
                      loading="lazy" decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${event.isIslamic ? 'bg-gradient-to-br from-green-50 to-cream-200' : 'bg-gradient-to-br from-cream-200 to-amber-50'}`}>
                      <div className="text-center p-4">
                        <div className="text-5xl mb-2">{event.isIslamic ? '🌙' : '🎭'}</div>
                        <div className="text-sm font-medium text-charcoal/60">{event.name[language as 'id' | 'en']}</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className={`badge text-xs ${event.isIslamic ? 'bg-green-100 text-green-700' : 'bg-cream text-gray-600'}`}>
                      {event.isIslamic ? (language === 'id' ? 'Islami' : 'Islamic') : (language === 'id' ? 'Budaya' : 'Cultural')}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-charcoal group-hover:text-maroon transition-colors text-sm leading-tight mb-3">
                    {event.name[language as 'id' | 'en']}
                  </h3>
                  <p className="text-xs text-gray-700 mb-3 line-clamp-2">{event.description[language as 'id' | 'en']}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar size={13} className="text-maroon flex-shrink-0" />
                    <span>{event.date[language as 'id' | 'en']}</span>
                  </div>
                  {event.duration && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="text-maroon">⏱</span>
                      <span>{event.duration[language as 'id' | 'en']}</span>
                    </div>
                  )}
                  {event.location && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <MapPin size={13} className="text-maroon flex-shrink-0" />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-cream-100 flex gap-2">
                  <Link to="/planner" className="flex-1 text-center text-xs bg-maroon/10 text-maroon py-2 rounded-lg font-medium hover:bg-maroon hover:text-white transition-all">
                    {language === 'id' ? '+ Tambah ke Planner' : '+ Add to Planner'}
                  </Link>
                </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
