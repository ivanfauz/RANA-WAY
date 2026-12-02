import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { regions } from '../../data/regions';
import { destinations } from '../../data/destinations';

// Region dots — koordinat dalam viewBox 0 0 500 600
const regionDots = [
  { id: 'kabupaten-pasaman-barat',      x: 55,  y: 68,  label: 'Pasaman Barat' },
  { id: 'kabupaten-pasaman',            x: 120, y: 48,  label: 'Pasaman' },
  { id: 'kabupaten-agam',               x: 95,  y: 168, label: 'Agam' },
  { id: 'kota-bukittinggi',             x: 148, y: 158, label: 'Bukittinggi' },
  { id: 'kabupaten-lima-puluh-kota',    x: 220, y: 135, label: 'Lima Puluh Kota' },
  { id: 'kota-payakumbuh',              x: 235, y: 165, label: 'Payakumbuh' },
  { id: 'kabupaten-padang-pariaman',    x: 75,  y: 230, label: 'Pdg. Pariaman' },
  { id: 'kota-pariaman',                x: 45,  y: 260, label: 'Pariaman' },
  { id: 'kota-padang-panjang',          x: 168, y: 218, label: 'Pdg. Panjang' },
  { id: 'kabupaten-tanah-datar',        x: 200, y: 248, label: 'Tanah Datar' },
  { id: 'kota-sawahlunto',              x: 255, y: 298, label: 'Sawahlunto' },
  { id: 'kabupaten-sijunjung',          x: 295, y: 278, label: 'Sijunjung' },
  { id: 'kota-padang',                  x: 82,  y: 328, label: 'Padang' },
  { id: 'kota-solok',                   x: 212, y: 328, label: 'Kota Solok' },
  { id: 'kabupaten-solok',              x: 238, y: 368, label: 'Kab. Solok' },
  { id: 'kabupaten-dharmasraya',        x: 355, y: 378, label: 'Dharmasraya' },
  { id: 'kabupaten-solok-selatan',      x: 298, y: 428, label: 'Solok Selatan' },
  { id: 'kabupaten-pesisir-selatan',    x: 135, y: 468, label: 'Pesisir Selatan' },
  { id: 'kabupaten-kepulauan-mentawai', x: 25,  y: 390, label: 'Mentawai' },
];

// SVG path Sumatera Barat yang lebih realistis
const SUMBAR_PATH = `
  M 145,15 L 175,18 L 205,25 L 235,32 L 268,28 L 295,35 L 318,48 L 335,62
  L 348,78 L 355,95 L 360,115 L 358,135 L 350,152 L 338,168 L 322,182
  L 308,195 L 298,210 L 292,228 L 288,248 L 290,268 L 295,288 L 298,308
  L 302,328 L 308,348 L 318,365 L 330,380 L 342,392 L 355,402 L 368,410
  L 378,418 L 382,430 L 378,445 L 368,458 L 352,468 L 335,475 L 315,480
  L 292,482 L 268,480 L 245,475 L 222,468 L 200,458 L 178,445 L 158,432
  L 138,418 L 120,402 L 105,385 L 92,368 L 80,350 L 68,332 L 58,312
  L 50,292 L 44,272 L 40,252 L 38,232 L 38,212 L 40,192 L 44,172
  L 50,155 L 58,138 L 68,122 L 80,108 L 92,95 L 105,82 L 118,70
  L 130,55 L 138,40 L 142,28 Z
`;

// Kepulauan Mentawai
const MENTAWAI_PATHS = [
  'M 22,268 L 28,265 L 32,270 L 35,282 L 33,295 L 28,305 L 22,308 L 17,302 L 15,290 L 17,278 Z',
  'M 18,318 L 25,315 L 30,322 L 32,335 L 28,348 L 22,355 L 15,352 L 12,342 L 12,330 Z',
  'M 15,368 L 22,364 L 28,370 L 30,382 L 26,392 L 20,396 L 13,392 L 10,382 L 12,372 Z',
];

// Laut / ocean background paths
const OCEAN_PATTERN = `M 0,0 L 500,0 L 500,600 L 0,600 Z`;

const SmartMap = ({ compact = false }) => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const selected = selectedRegion ? regions.find(r => r.id === selectedRegion) : null;
  const regionDests = selectedRegion ? destinations.filter(d => d.regionId === selectedRegion).slice(0, 4) : [];

  const handleRegionClick = (regionId: string) => {
    setSelectedRegion(regionId === selectedRegion ? null : regionId);
  };

  const handleExplore = () => {
    navigate(selectedRegion ? `/explore?region=${selectedRegion}` : '/explore');
  };

  return (
    <div className={`flex flex-col lg:flex-row gap-6 ${compact ? '' : 'min-h-[400px]'}`}>

      {/* ---- Map Area ---- */}
      <div
        className="flex-1 relative rounded-2xl overflow-hidden border border-cream-200 shadow-inner"
        style={{ minHeight: compact ? '320px' : '420px', background: 'linear-gradient(135deg, #C8E6F5 0%, #A8D5EA 40%, #88C5DF 100%)' }}>

        <svg
          viewBox="0 0 400 540"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            {/* Ocean texture */}
            <pattern id="oceanWave" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
              <path d="M0,10 Q10,5 20,10 Q30,15 40,10" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
            </pattern>

            {/* Land gradient — hijau ke kuning ke coklat (topografi) */}
            <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#C8E6A0" />
              <stop offset="30%"  stopColor="#A8D070" />
              <stop offset="60%"  stopColor="#E8D88A" />
              <stop offset="100%" stopColor="#D4B870" />
            </linearGradient>

            {/* Shadow untuk daratan */}
            <filter id="landShadow" x="-5%" y="-5%" width="110%" height="110%">
              <feDropShadow dx="2" dy="3" stdDeviation="3" floodColor="rgba(0,0,0,0.25)" />
            </filter>

            {/* Mentawai gradient */}
            <linearGradient id="mentawaiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"  stopColor="#B8D870" />
              <stop offset="100%" stopColor="#98C850" />
            </linearGradient>

            {/* Selected region glow */}
            <filter id="regionGlow">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>

            {/* Dot glow */}
            <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Ocean background */}
          <rect width="400" height="540" fill="url(#oceanWave)" />
          <rect width="400" height="540" fill="rgba(100,180,220,0.3)" />

          {/* Ocean wave lines */}
          {[0,1,2,3,4].map(i => (
            <path key={i}
              d={`M${i*80},${80+i*30} Q${i*80+40},${70+i*30} ${i*80+80},${80+i*30}`}
              fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
          ))}

          {/* Sumatera Barat mainland */}
          <path
            d={SUMBAR_PATH}
            fill="url(#landGrad)"
            stroke="#8B6914"
            strokeWidth="1.2"
            filter="url(#landShadow)"
          />

          {/* Terrain lines (kontur topografi halus) */}
          <path d="M 120,100 Q 180,90 240,110 Q 280,125 300,150" fill="none" stroke="rgba(139,105,20,0.15)" strokeWidth="1"/>
          <path d="M 100,180 Q 160,165 220,180 Q 270,192 290,210" fill="none" stroke="rgba(139,105,20,0.12)" strokeWidth="1"/>
          <path d="M 80,260 Q 150,245 210,260 Q 260,272 280,290" fill="none" stroke="rgba(139,105,20,0.1)" strokeWidth="1"/>

          {/* Kepulauan Mentawai */}
          {MENTAWAI_PATHS.map((path, i) => (
            <path key={i} d={path}
              fill="url(#mentawaiGrad)"
              stroke="#8B6914"
              strokeWidth="0.8"
              filter="url(#landShadow)"
            />
          ))}

          {/* Garis pantai highlight */}
          <path d={SUMBAR_PATH} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5"/>

          {/* Compass rose — pojok kanan atas */}
          <g transform="translate(365,35)">
            <circle cx="0" cy="0" r="16" fill="rgba(255,255,255,0.85)" stroke="#D4AF37" strokeWidth="1"/>
            {/* N */}
            <path d="M0,-12 L3,-4 L0,-7 L-3,-4 Z" fill="#8B1A1A"/>
            {/* S */}
            <path d="M0,12 L3,4 L0,7 L-3,4 Z" fill="#555"/>
            {/* E */}
            <path d="M12,0 L4,3 L7,0 L4,-3 Z" fill="#555"/>
            {/* W */}
            <path d="M-12,0 L-4,3 L-7,0 L-4,-3 Z" fill="#555"/>
            {/* Center */}
            <circle cx="0" cy="0" r="2" fill="#D4AF37"/>
            <text x="0" y="-15" textAnchor="middle" fontSize="6" fill="#8B1A1A" fontWeight="bold">N</text>
          </g>

          {/* Scale bar — pojok kiri bawah */}
          <g transform="translate(12,520)">
            <rect x="0" y="0" width="60" height="4" fill="none" stroke="#666" strokeWidth="0.8"/>
            <rect x="0" y="0" width="30" height="4" fill="#666"/>
            <text x="0" y="12" fontSize="5.5" fill="#555">0</text>
            <text x="25" y="12" fontSize="5.5" fill="#555">50km</text>
            <text x="52" y="12" fontSize="5.5" fill="#555">100</text>
          </g>

          {/* Region dots */}
          {regionDots.map(dot => {
            const isHovered = hoveredRegion === dot.id;
            const isSelected = selectedRegion === dot.id;
            const region = regions.find(r => r.id === dot.id);
            return (
              <g key={dot.id}
                onClick={() => handleRegionClick(dot.id)}
                onMouseEnter={() => setHoveredRegion(dot.id)}
                onMouseLeave={() => setHoveredRegion(null)}
                style={{ cursor: 'pointer' }}>

                {/* Pulse ring saat selected */}
                {isSelected && (
                  <circle cx={dot.x} cy={dot.y} r="12"
                    fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.6"
                    style={{ animation: 'mapPulse 1.5s ease-in-out infinite' }}/>
                )}

                {/* Dot outer ring */}
                <circle cx={dot.x} cy={dot.y}
                  r={isSelected ? 7 : isHovered ? 6 : 4.5}
                  fill={isSelected ? '#8B1A1A' : isHovered ? '#A02020' : '#8B1A1A'}
                  fillOpacity={isSelected ? 1 : isHovered ? 0.9 : 0.7}
                  stroke="white"
                  strokeWidth={isSelected ? 1.5 : 1}
                  filter={isSelected || isHovered ? 'url(#dotGlow)' : ''}
                  style={{ transition: 'all 0.15s ease' }}
                />

                {/* Center dot */}
                {isSelected && (
                  <circle cx={dot.x} cy={dot.y} r="2.5" fill="#D4AF37"/>
                )}

                {/* Label tooltip */}
                {(isHovered || isSelected) && (
                  <g>
                    <rect
                      x={dot.x - (dot.label.length * 3.2)}
                      y={dot.y - 22}
                      width={dot.label.length * 6.4}
                      height={14}
                      rx="3"
                      fill={isSelected ? '#8B1A1A' : 'rgba(44,44,44,0.88)'}
                      stroke={isSelected ? '#D4AF37' : 'rgba(255,255,255,0.2)'}
                      strokeWidth="0.5"
                    />
                    <text
                      x={dot.x}
                      y={dot.y - 12}
                      textAnchor="middle"
                      fontSize="6.5"
                      fill="white"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                    >
                      {dot.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Overlay CSS animation */}
        <style>{`
          @keyframes mapPulse {
            0%, 100% { r: 10; opacity: 0.6; }
            50% { r: 14; opacity: 0.2; }
          }
        `}</style>

        {/* Header badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-cream-200">
          <div className="text-xs font-bold text-charcoal uppercase tracking-wide">Sumatera Barat</div>
          <div className="text-xs text-maroon font-medium">{language === 'id' ? '19 Kabupaten/Kota' : '19 Regencies/Cities'}</div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 bg-white/85 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm border border-cream-200">
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <div className="w-3 h-3 rounded-full bg-maroon/70 border border-white" />
            <span>{language === 'id' ? 'Klik wilayah untuk detail' : 'Click region for details'}</span>
          </div>
        </div>
      </div>

      {/* ---- Info Panel ---- */}
      <div className="lg:w-72 flex flex-col gap-4">
        {selected ? (
          <>
            <div className="bg-white rounded-xl border border-cream-200 p-5 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-semibold text-maroon uppercase tracking-wider">{selected.type}</span>
                  <h3 className="font-bold text-charcoal text-lg mt-0.5 leading-tight">{selected.name}</h3>
                </div>
                <button onClick={() => setSelectedRegion(null)}
                  className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-charcoal hover:bg-cream rounded-full transition-all text-base leading-none">&times;</button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">{selected.description[language]}</p>

              {/* Categories */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selected.categories.map((cat: string) => {
                  const catColors: Record<string, string> = {
                    nature: 'bg-green-100 text-green-700',
                    culture: 'bg-amber-100 text-amber-700',
                    culinary: 'bg-orange-100 text-orange-700',
                    shopping: 'bg-pink-100 text-pink-700',
                    adventure: 'bg-red-100 text-red-700',
                    experience: 'bg-purple-100 text-purple-700',
                  };
                  const catIcons: Record<string, string> = { nature: '🌿', culture: '🏛️', culinary: '🍛', shopping: '🛍️', adventure: '🧗', experience: '🎨' };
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
                  <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Highlights</div>
                  <div className="flex flex-wrap gap-1">
                    {selected.highlights.slice(0, 4).map((h: string) => (
                      <span key={h} className="text-xs bg-cream px-2 py-0.5 rounded border border-cream-300 text-charcoal">{h}</span>
                    ))}
                  </div>
                </div>
              )}

              <button onClick={handleExplore} className="btn-primary w-full justify-center text-sm py-2.5">
                {language === 'id' ? 'Jelajahi Wilayah Ini' : 'Explore This Region'}
              </button>
            </div>

            {/* Destinations preview */}
            {regionDests.length > 0 && (
              <div className="bg-white rounded-xl border border-cream-200 p-4 shadow-sm">
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">
                  {language === 'id' ? 'Destinasi' : 'Destinations'}
                </div>
                <div className="space-y-2">
                  {regionDests.map((dest: any) => (
                    <div key={dest.id} className="flex items-center gap-2.5 group cursor-pointer"
                      onClick={() => navigate(`/destinations/${dest.id}`)}>
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-cream-200">
                        {dest.image
                          ? <img src={dest.image} alt={dest.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                          : <div className="w-full h-full flex items-center justify-center text-lg">
                              {dest.category === 'nature' ? '🌿' : dest.category === 'culture' ? '🏛️' : '📍'}
                            </div>
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{dest.name}</div>
                        <div className="flex items-center gap-1 text-xs text-gray-600">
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
          <div className="bg-white rounded-xl border border-cream-200 p-6 text-center flex-1 flex flex-col items-center justify-center shadow-sm">
            <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center text-3xl mb-3 border border-cream-200">
              🗺️
            </div>
            <h3 className="font-bold text-charcoal mb-2">
              {language === 'id' ? 'Smart Map Sumatera Barat' : 'West Sumatra Smart Map'}
            </h3>
            <p className="text-sm text-gray-700 mb-5 leading-relaxed">
              {language === 'id'
                ? 'Klik titik merah pada peta untuk melihat informasi wilayah, destinasi, dan kategori wisata.'
                : 'Click a red dot on the map to see region info, destinations, and tourism categories.'}
            </p>
            <div className="grid grid-cols-3 gap-3 w-full mb-5">
              {[
                { value: '19', label: language === 'id' ? 'Wilayah' : 'Regions' },
                { value: '30+', label: language === 'id' ? 'Destinasi' : 'Destinations' },
                { value: '6', label: "RANA WAY'S" },
              ].map(s => (
                <div key={s.label} className="bg-cream rounded-lg p-2.5 text-center border border-cream-200">
                  <div className="font-bold text-maroon text-lg leading-none">{s.value}</div>
                  <div className="text-gray-700 text-xs mt-1">{s.label}</div>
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
