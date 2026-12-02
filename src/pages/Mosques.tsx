import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, X, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { mosques } from '../data/mosques';
import { regions } from '../data/regions';

const Mosques = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Masjid',
    description: language === 'id' ? 'Masjid bersejarah dan megah di Sumatera Barat untuk ibadah selama perjalananmu.' : 'Historic and grand mosques in West Sumatra for worship during your journey.',
  });

  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  const filtered = mosques.filter(m => {
    const q = search.toLowerCase();
    const matchSearch = !search || m.name.toLowerCase().includes(q) || m.region.toLowerCase().includes(q);
    const matchRegion = !selectedRegion || m.regionId === selectedRegion;
    return matchSearch && matchRegion;
  });

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('muslim', 'mosques')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Temukan masjid terdekat di perjalananmu' : 'Find mosques near you on your journey'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Muslim Features Quick Links */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: '🧭', label: t('muslim', 'qibla'), path: '/qibla' },
            { icon: '🕐', label: t('muslim', 'prayerTimes'), path: '/prayer-times' },
            { icon: '🍛', label: language === 'id' ? 'Kuliner Halal' : 'Halal Food', path: '/culinary' },
          ].map(item => (
            <Link key={item.path} to={item.path}
              className="flex flex-col items-center gap-2 bg-white border border-cream-200 rounded-xl p-4 hover:border-maroon/40 transition-all text-center group">
              <span className="text-3xl">{item.icon}</span>
              <span className="text-sm font-medium text-charcoal group-hover:text-maroon transition-colors">{item.label}</span>
            </Link>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
            <label htmlFor="mosques-search" className="sr-only">{language === 'id' ? 'Cari masjid' : 'Search mosques'}</label>
              <input id="mosques-search" type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder={language === 'id' ? 'Cari masjid...' : 'Search mosques...'}
              className="input-field pl-10 py-2.5 text-sm" />
          </div>
          <label htmlFor="mosques-region" className="sr-only">{language === 'id' ? 'Filter wilayah' : 'Filter region'}</label>
            <select id="mosques-region" value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className="input-field py-2.5 text-sm min-w-40">
            <option value="">{language === 'id' ? 'Semua Wilayah' : 'All Regions'}</option>
            {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          {(search || selectedRegion) && (
            <button onClick={() => { setSearch(''); setSelectedRegion(''); }} className="flex items-center gap-1.5 text-sm text-red-500 border border-red-200 rounded px-3 hover:bg-red-50">
              <X size={13} /> {t('common', 'cancel')}
            </button>
          )}
        </div>

        <p className="text-sm text-gray-700 mb-6">{filtered.length} {language === 'id' ? 'masjid ditemukan' : 'mosques found'}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🕌</div>
            <p className="text-gray-700">{t('common', 'noResults')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(mosque => (
              <div key={mosque.id} className="card p-5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🕌</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-charcoal line-clamp-2">{mosque.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-600 mt-0.5">
                      <MapPin size={11} /><span className="line-clamp-1">{mosque.region}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-700 mb-4 line-clamp-2">{mosque.description[language]}</p>

                <div className="space-y-2 mb-4">
                  {mosque.address && (
                    <div className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="text-green-800 flex-shrink-0">📍</span>
                      <span className="line-clamp-1">{mosque.address}</span>
                    </div>
                  )}
                  {mosque.capacity && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="text-green-600">👥</span>
                      <span>{language === 'id' ? `Kapasitas: ${mosque.capacity.toLocaleString()} jamaah` : `Capacity: ${mosque.capacity.toLocaleString()} worshipers`}</span>
                    </div>
                  )}
                </div>

                {mosque.facilities && mosque.facilities.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {mosque.facilities.slice(0, 3).map(f => (
                      <span key={f} className="tag text-xs">{f}</span>
                    ))}
                    {mosque.facilities.length > 3 && (
                      <span className="tag text-xs">+{mosque.facilities.length - 3}</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mosques;
