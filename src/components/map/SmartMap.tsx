import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { regions } from '../../data/regions';
import { destinations } from '../../data/destinations';

// Region dots positioned on West Sumatra map (percentage based)
const regionDots = [
  { id: 'kabupaten-pasaman',          x: 22, y: 8,  label: 'Pasaman' },
  { id: 'kabupaten-pasaman-barat',    x: 10, y: 12, label: 'Pasbar' },
  { id: 'kota-bukittinggi',           x: 28, y: 26, label: 'Bukittinggi' },
  { id: 'kabupaten-agam',             x: 18, y: 28, label: 'Agam' },
  { id: 'kabupaten-lima-puluh-kota',  x: 42, y: 22, label: '50 Kota' },
  { id: 'kota-payakumbuh',            x: 44, y: 28, label: 'Payakumbuh' },
  { id: 'kota-padang-panjang',        x: 32, y: 36, label: 'Pdg Panjang' },
  { id: 'kabupaten-tanah-datar',      x: 36, y: 40, label: 'Tanah Datar' },
  { id: 'kabupaten-padang-pariaman',  x: 14, y: 38, label: 'Pdg Pariaman' },
  { id: 'kota-pariaman',              x: 8,  y: 44, label: 'Pariaman' },
  { id: 'kota-padang',                x: 16, y: 56, label: 'Padang' },
  { id: 'kabupaten-sijunjung',        x: 52, y: 48, label: 'Sijunjung' },
  { id: 'kota-sawahlunto',            x: 46, y: 50, label: 'Sawahlunto' },
  { id: 'kota-solok',                 x: 40, y: 56, label: 'Kota Solok' },
  { id: 'kabupaten-solok',            x: 44, y: 62, label: 'Kab. Solok' },
  { id: 'kabupaten-pesisir-selatan',  x: 24, y: 76, label: 'Pesisir Sel.' },
  { id: 'kabupaten-solok-selatan',    x: 56, y: 70, label: 'Solok Sel.' },
  { id: 'kabupaten-dharmasraya',      x: 62, y: 64, label: 'Dharmasraya' },
  { id: 'kabupaten-kepulauan-mentawai', x: 4, y: 68, label: 'Mentawai' },
];

const SmartMap = ({ compact = false }) => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);

  const selected = selectedRegion ? regions.find(r => r.id === selectedRegion) : null;
  const regionDests = selectedRegion ? destinations.filter(d => d.regionId === selectedRegion).slice(0, 4) : [];

  const handleRegionClick = (regionId) => {
    setSelectedRegion(regionId === selectedRegion ? null : regionId);
  };

  const handleExplore = () => {
    if (selectedRegion) {
      navigate(`/explore?region=${selectedRegion}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <div className={`flex flex-col lg:flex-row gap-6 ${compact ? '' : 'min-h-[400px]'}`}>
      {/* Map Area */}
      <div className="flex-1 relative bg-gradient-to-br from-cream-100 to-cream-200 rounded-2xl overflow-hidden border border-cream-300"
        style={{ minHeight: compact ? '300px' : '400px' }}>

        {/* Sumatera Barat outline - SVG background shape */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* West Sumatra simplified shape */}
          <defs>
            <radialGradient id="mapGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FAF6EE" />
              <stop offset="100%" stopColor="#F5EDD8" />
            </radialGradient>
          </defs>
          {/* Mainland */}
          <path
            d="M 8 5 L 65 5 L 72 15 L 68 30 L 60 45 L 58 65 L 48 82 L 30 90 L 12 85 L 6 70 L 8 50 L 12 35 L 8 20 Z"
            fill="url(#mapGrad)"
            stroke="#D4AF37"
            strokeWidth="0.8"
            opacity="0.7"
          />
          {/* Mentawai Islands */}
          <ellipse cx="5" cy="60" rx="3" ry="8" fill="#FAF6EE" stroke="#D4AF37" strokeWidth="0.5" opacity="0.7" />
          <ellipse cx="4" cy="72" rx="2" ry="5" fill="#FAF6EE" stroke="#D4AF37" strokeWidth="0.5" opacity="0.7" />
        </svg>

        {/* West Sumatra label */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 text-xs font-semibold text-maroon/60 uppercase tracking-widest whitespace-nowrap">
          Sumatera Barat
        </div>

        {/* Region dots */}
        {regionDots.map(dot => {
          const region = regions.find(r => r.id === dot.id);
          const isHovered = hoveredRegion === dot.id;
          const isSelected = selectedRegion === dot.id;
          return (
            <button
              key={dot.id}
              onClick={() => handleRegionClick(dot.id)}
              onMouseEnter={() => setHoveredRegion(dot.id)}
              onMouseLeave={() => setHoveredRegion(null)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
              title={region?.name || dot.label}
            >
              {/* Dot */}
              <div className={`rounded-full transition-all duration-200 flex items-center justify-center
                ${isSelected
                  ? 'w-5 h-5 bg-maroon shadow-lg shadow-maroon/40 ring-2 ring-gold ring-offset-1'
                  : isHovered
                    ? 'w-4 h-4 bg-maroon/80 shadow-md'
                    : 'w-3 h-3 bg-maroon/60 hover:bg-maroon'
                }`}>
                {isSelected && <div className="w-1.5 h-1.5 bg-gold rounded-full" />}
              </div>
              {/* Label on hover */}
              {(isHovered || isSelected) && (
                <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 
                  px-2 py-1 rounded text-xs font-medium whitespace-nowrap z-20 pointer-events-none
                  ${isSelected ? 'bg-maroon text-white' : 'bg-charcoal/80 text-white'}`}>
                  {dot.label}
                </div>
              )}
            </button>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs text-gray-500">
          <div className="w-2.5 h-2.5 rounded-full bg-maroon/60" />
          <span>{language === 'id' ? 'Klik wilayah' : 'Click region'}</span>
        </div>

        {/* 19 regions badge */}
        <div className="absolute bottom-3 right-3 bg-maroon/10 border border-maroon/20 rounded-lg px-2 py-1 text-xs text-maroon font-medium">
          19 {language === 'id' ? 'Wilayah' : 'Regions'}
        </div>
      </div>

      {/* Info Panel */}
      <div className="lg:w-72 flex flex-col gap-4">
        {selected ? (
          <>
            <div className="bg-white rounded-xl border border-cream-200 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-semibold text-maroon uppercase tracking-wider">{selected.type}</span>
                  <h3 className="font-bold text-charcoal text-lg mt-0.5">{selected.name}</h3>
                </div>
                <button onClick={() => setSelectedRegion(null)}
                  className="text-gray-400 hover:text-charcoal text-lg leading-none">&times;</button>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{selected.description[language]}</p>

              {/* Categories */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selected.categories.map(cat => {
                  const catColors = {
                    nature: 'bg-green-100 text-green-700',
                    culture: 'bg-amber-100 text-amber-700',
                    culinary: 'bg-orange-100 text-orange-700',
                    shopping: 'bg-pink-100 text-pink-700',
                    adventure: 'bg-red-100 text-red-700',
                    experience: 'bg-purple-100 text-purple-700',
                  };
                  const catIcons = { nature: '🌿', culture: '🏛️', culinary: '🍛', shopping: '🛍️', adventure: '🧗', experience: '🎨' };
                  return (
                    <span key={cat} className={`text-xs px-2 py-0.5 rounded-full font-medium ${catColors[cat] || 'bg-gray-100 text-gray-600'}`}>
                      {catIcons[cat]} {cat}
                    </span>
                  );
                })}
              </div>

              {/* Highlights */}
              {selected.highlights && selected.highlights.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Highlights</div>
                  <div className="flex flex-wrap gap-1">
                    {selected.highlights.slice(0, 4).map(h => (
                      <span key={h} className="text-xs bg-cream px-2 py-0.5 rounded border border-cream-300 text-charcoal">{h}</span>
                    ))}
                  </div>
                </div>
              )}

              <button onClick={handleExplore}
                className="btn-primary w-full justify-center text-sm py-2.5">
                {language === 'id' ? 'Jelajahi Wilayah Ini' : 'Explore This Region'}
              </button>
            </div>

            {/* Destinations preview */}
            {regionDests.length > 0 && (
              <div className="bg-white rounded-xl border border-cream-200 p-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  {language === 'id' ? 'Destinasi' : 'Destinations'}
                </div>
                <div className="space-y-2">
                  {regionDests.map(dest => (
                    <div key={dest.id} className="flex items-center gap-2.5 group cursor-pointer"
                      onClick={() => navigate(`/destinations/${dest.id}`)}>
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-cream-200">
                        {dest.image
                          ? <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                          : <div className="w-full h-full flex items-center justify-center text-lg">
                              {dest.category === 'nature' ? '🌿' : dest.category === 'culture' ? '🏛️' : '📍'}
                            </div>
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{dest.name}</div>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <span className="text-gold">★</span>
                          <span>{dest.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-xl border border-cream-200 p-6 text-center flex-1 flex flex-col items-center justify-center">
            <div className="text-4xl mb-3">🗺️</div>
            <h3 className="font-bold text-charcoal mb-2">
              {language === 'id' ? 'Smart Map Sumatera Barat' : 'West Sumatra Smart Map'}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              {language === 'id'
                ? 'Klik titik pada peta untuk melihat informasi wilayah, destinasi, dan kategori wisata.'
                : 'Click a dot on the map to see region information, destinations, and tourism categories.'}
            </p>
            <div className="grid grid-cols-3 gap-3 w-full mb-4">
              {[
                { value: '19', label: language === 'id' ? 'Wilayah' : 'Regions' },
                { value: '30+', label: language === 'id' ? 'Destinasi' : 'Destinations' },
                { value: '6', label: "RANA WAY'S" },
              ].map(s => (
                <div key={s.label} className="bg-cream rounded-lg p-2 text-center">
                  <div className="font-bold text-maroon text-lg">{s.value}</div>
                  <div className="text-gray-500 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
            <button onClick={handleExplore} className="btn-primary text-sm w-full justify-center py-2.5">
              {language === 'id' ? 'Jelajahi Semua Wilayah' : 'Explore All Regions'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartMap;
