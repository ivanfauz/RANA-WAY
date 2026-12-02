import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Star, Calendar, ChevronRight, Droplets, CloudRain, Mosque, Navigation2, Clock3, Utensils, Building2, Package, CloudSun, Theater, Moon, Trees, Landmark, Mountain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getFeaturedDestinations } from '../data/destinations';
import { getUpcomingEvents } from '../data/events';
import { weatherData } from '../data/weather';
import { categoryMap } from '../data/recommendations';
import { getWeatherIcon, formatRating } from '../utils/helpers';
import SmartMap from '../components/map/SmartMap';
import GonjongDivider from '../components/ui/GonjongDivider';
import RumahGadangWatermark from '../components/ui/RumahGadangWatermark';
import useSEO from '../hooks/useSEO';

// Hero slide images from assets
import imgDanauManinjau from '../assets/gambar/Kab. Agam/Danau Maninjau_.jpg';
import imgLembahHarau from '../assets/gambar/Kab. Limah Puluh Kota/Lembah Harau.jpg';
import imgJamGadang from '../assets/gambar/Kota Bukittinggi/Jam Gadang.jpg';
import imgKawasanMandeh from '../assets/gambar/Kab. Pesisir Selatan/Kawasan Mandeh.jpg';
import imgIstanoPagaruyung from '../assets/gambar/Kab. Tanah Datar/istano-basa-pagaruyung-keindahan-budaya-minangkabau.jpg';

// ---- Pucuk Rebung Ornament (SVG inline) ----
const PucukRebung = ({ className = '', color = '#D4AF37', opacity = 0.15 }) => (
  <svg aria-hidden="true" focusable="false" className={`absolute pointer-events-none select-none ${className}`} viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Pucuk rebung — bamboo shoot motif row */}
    {[0,1,2,3,4,5].map(i => (
      <g key={i} transform={`translate(${i * 20}, 0)`}>
        <path d={`M10,70 L10,40 Q10,20 16,10 Q18,5 20,10 Q26,20 26,40 L26,70`}
          fill={color} opacity={opacity} />
        <path d={`M13,50 Q8,40 6,30 Q10,35 13,45`}
          fill={color} opacity={opacity * 1.2} />
        <path d={`M23,50 Q28,40 30,30 Q26,35 23,45`}
          fill={color} opacity={opacity * 1.2} />
      </g>
    ))}
    {/* Horizontal base line */}
    <line x1="0" y1="70" x2="120" y2="70" stroke={color} strokeWidth="1.5" opacity={opacity * 2} />
  </svg>
);

// ---- Marawa Stripe Divider ----
const MarawaDivider = () => (
  <div className="flex h-1.5 w-full">
    <div className="flex-1 bg-maroon" />
    <div className="flex-1 bg-gold" />
    <div className="flex-1 bg-charcoal" />
  </div>
);

// ---- Gold Line Decoration ----
const GoldAccent = ({ center = false }) => (
  <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
    <div className="w-8 h-0.5 bg-gold" />
    <div className="w-2 h-2 bg-gold rotate-45" />
    <div className="w-8 h-0.5 bg-gold" />
  </div>
);

// ---- Hero Section ----
const Hero = () => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { img: imgDanauManinjau, title: 'Danau Maninjau', subtitle: 'Kabupaten Agam', gradient: 'from-black/80 via-black/55 to-black/30' },
    { img: imgLembahHarau, title: 'Lembah Harau', subtitle: 'Lima Puluh Kota', gradient: 'from-black/85 via-black/60 to-black/35' },
    { img: imgJamGadang, title: 'Jam Gadang', subtitle: 'Kota Bukittinggi', gradient: 'from-black/85 via-maroon/55 to-black/35' },
    { img: imgKawasanMandeh, title: 'Kawasan Mandeh', subtitle: 'Pesisir Selatan', gradient: 'from-black/85 via-black/60 to-black/35' },
    { img: imgIstanoPagaruyung, title: 'Istano Pagaruyung', subtitle: 'Tanah Datar', gradient: 'from-black/80 via-maroon/55 to-black/30' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image slideshow */}
      {slides.map((slide, i) => (
        <div key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
          <img src={slide.img} alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding={i === 0 ? 'sync' : 'async'}
            className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        </div>
      ))}

      {/* Pucuk rebung ornament top */}
      <PucukRebung className="top-0 left-0 w-48 h-32 opacity-30 [mask-image:linear-gradient(to_right,black_60%,transparent)]" color="#D4AF37" opacity={0.25} />
      <PucukRebung className="top-0 right-0 w-48 h-32 opacity-30 scale-x-[-1] [mask-image:linear-gradient(to_left,black_60%,transparent)]" color="#D4AF37" opacity={0.25} />

      {/* Slide location indicator - right side */}
      <div className="absolute top-1/3 right-8 lg:right-12 text-right hidden lg:block z-10">
        <div className="bg-black/30 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
          <div className="text-white font-bold text-sm">{slides[currentSlide].title}</div>
          <div className="text-gold text-xs mt-0.5">{slides[currentSlide].subtitle}</div>
        </div>
      </div>

        {/* Slide dots — 44px tap targets (WCAG 2.5.8) */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex z-10" role="tablist" aria-label={language === 'id' ? 'Slide hero' : 'Hero slides'}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrentSlide(i)}
              role="tab"
              aria-selected={i === currentSlide}
              aria-label={`${language === 'id' ? 'Slide' : 'Slide'} ${i + 1} ${language === 'id' ? 'dari' : 'of'} ${slides.length}`}
              className="p-2.5 flex items-center justify-center">
              <span className={`block transition-all duration-300 rounded-full ${i === currentSlide ? 'w-6 h-3 bg-gold' : 'w-3 h-3 bg-white/70'}`} />
            </button>
          ))}
        </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 text-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
            <MapPin size={13} />
            <span>Your Way to Explore West Sumatra</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
            {t('home', 'heroTitle')}
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-white/80 leading-relaxed mb-10">
            {t('home', 'heroSubtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/explore" className="btn-secondary text-base px-8 py-3.5 justify-center shadow-lg">
              {t('home', 'heroCTA')}
              <ArrowRight size={18} />
            </Link>
            <Link to="/planner"
              className="flex items-center gap-2 justify-center px-8 py-3.5 border-2 border-white/40 text-white rounded font-semibold hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm">
              {t('home', 'heroCTAPlanner')}
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 justify-center lg:justify-start">
            {[
              { value: '19', label: language === 'id' ? 'Wilayah' : 'Regions' },
              { value: '100+', label: language === 'id' ? 'Destinasi' : 'Destinations' },
              { value: '6', label: "RANA WAY'S" },
            ].map(stat => (
              <div key={stat.label} className="text-center backdrop-blur-sm">
                <div className="text-2xl font-bold text-gold">{stat.value}</div>
                <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marawa stripe at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <MarawaDivider />
      </div>

      {/* Rumah Gadang watermark — pojok kanan bawah hero */}
      <RumahGadangWatermark color="#D4AF37" opacity={0.08} position="right" hideOnMobile={true} />
    </section>
  );
};

// ---- Section Heading with Pucuk Rebung ----
const SectionHeading = ({ title, subtitle, center = false, light = false }) => (
  <div className={`mb-10 ${center ? 'text-center' : ''}`}>
    <GoldAccent center={center} />
    <h2 className={`text-2xl sm:text-3xl font-bold ${light ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
    {subtitle && <p className={`mt-2 text-base ${light ? 'text-cream-300' : 'text-gray-700'}`}>{subtitle}</p>}
  </div>
);

// ---- Destination Card ----
const DestinationCard = ({ destination }) => {
  const { language } = useLanguage();
  return (
    <Link to={`/destinations/${destination.id}`} className="card group cursor-pointer flex-shrink-0 w-64 sm:w-auto">
      <div className="aspect-[4/3] relative overflow-hidden bg-cream-200">
        {destination.image ? (
          <img src={destination.image} alt=""
            loading="lazy" decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-cream-200 to-cream-300">
            <div className="text-maroon/50 mb-2">
              {destination.category === 'nature' ? <Trees size={36} /> : destination.category === 'culture' ? <Landmark size={36} /> : destination.category === 'adventure' ? <Mountain size={36} /> : <MapPin size={36} />}
            </div>
            <div className="text-xs font-medium text-charcoal/60">{destination.name}</div>
          </div>
        )}
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-3 left-3">
          <span className={`badge text-xs ${destination.category === 'nature' ? 'bg-green-500/80 text-white' : destination.category === 'culture' ? 'bg-amber-500/80 text-white' : 'bg-maroon/80 text-white'}`}>
            {destination.category}
          </span>
        </div>
        {/* Hover name overlay */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="text-white text-sm font-semibold line-clamp-1">{destination.name}</div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-charcoal group-hover:text-maroon transition-colors text-sm line-clamp-1">{destination.name}</h3>
        <div className="flex items-center gap-1 mt-1 text-xs text-gray-700">
          <MapPin size={11} />
          <span className="line-clamp-1">{destination.region}</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <Star size={11} className="text-gold-400 fill-current" />
            <span className="text-xs font-medium">{formatRating(destination.rating)}</span>
            <span className="text-xs text-gray-600">({destination.reviewCount})</span>
          </div>
          <span className="text-xs text-maroon font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            {language === 'id' ? 'Lihat' : 'View'} <ChevronRight size={11} />
          </span>
        </div>
      </div>
    </Link>
  );
};

// ---- RANA WAY'S Section ----
const RanaWaysSection = ({ t, language }) => {
  const categories = Object.entries(categoryMap);
  return (
    <section className="py-20 bg-charcoal relative overflow-hidden">
      {/* Pucuk rebung decoration */}
      <PucukRebung className="bottom-0 left-0 w-64 h-20" color="#D4AF37" opacity={0.08} />
      <PucukRebung className="bottom-0 right-0 w-64 h-20 scale-x-[-1]" color="#D4AF37" opacity={0.08} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('home', 'ranaWaysTitle')}
          subtitle={t('home', 'ranaWaysSubtitle')}
          center={true}
          light={true}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map(([key, cat]) => (
            <Link key={key} to={`/explore?category=${key}`}
              className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-gold/40 transition-all duration-300 cursor-pointer">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_20px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:scale-[1.04]">
                <span className="text-3xl drop-shadow-[0_3px_8px_rgba(0,0,0,0.25)]">{cat.icon}</span>
              </div>
              <h3 className="font-bold text-white text-sm mb-1 tracking-wide">{cat[language] || cat.id}</h3>
              <p className="text-cream-400 text-xs leading-relaxed line-clamp-2">{cat.description[language]}</p>
              <div className="mt-4 flex items-center text-gold text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {language === 'id' ? 'Jelajahi' : 'Explore'} <ChevronRight size={13} className="ml-1" />
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/rana-ways" className="btn-secondary">
            {language === 'id' ? "Lihat Semua RANA WAY'S" : "View All RANA WAY'S"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

// ---- Smart Map Section ----
const SmartMapSection = ({ t }) => (
  <section className="py-16 bg-cream relative overflow-hidden">
    {/* Pucuk rebung decoration */}
    <PucukRebung className="top-0 right-0 w-48 h-16" color="#8B1A1A" opacity={0.06} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-10">
        <SectionHeading
          title={t('home', 'smartMapTitle')}
          subtitle={t('home', 'smartMapSubtitle')}
        />
        <Link to="/explore" className="hidden sm:inline-flex items-center gap-1 min-h-11 text-maroon text-sm font-medium hover:underline mb-10">
          {t('home', 'exploreMap')} <ChevronRight size={14} />
        </Link>
      </div>
      <SmartMap compact={true} />
    </div>
  </section>
);

// ---- Weather Preview ----
const WeatherPreview = ({ t, language }) => {
  const weather = weatherData.slice(0, 4);
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <SectionHeading
            title={t('home', 'weatherTitle')}
            subtitle={t('home', 'weatherSubtitle')}
          />
          <Link to="/weather" className="hidden sm:inline-flex items-center gap-1 min-h-11 text-maroon text-sm font-medium hover:underline mb-10">
            {t('home', 'viewAll')} <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {weather.map(w => (
            <Link key={w.regionId} to={`/weather?region=${w.regionId}`}
              className={`bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer ${w.alert ? 'border-2 border-amber-400' : 'border border-cream-200'}`}>
              {w.alert && (
                <div className="flex items-center gap-1 text-amber-600 text-xs font-medium mb-2">
                  ⚠️ {language === 'id' ? 'Peringatan' : 'Alert'}
                </div>
              )}
              <div className="text-3xl mb-2">{getWeatherIcon(w.condition)}</div>
              <div className="text-2xl font-bold text-charcoal">{w.temperature}°C</div>
              <div className="text-sm text-gray-700 mt-0.5">{w.conditionLabel[language]}</div>
              <div className="text-xs font-medium text-charcoal mt-2 line-clamp-1">{w.region}</div>
              <div className="flex items-center gap-3 mt-3 text-xs text-gray-600">
                <span className="flex items-center gap-1"><Droplets size={11} />{w.humidity}%</span>
                <span className="flex items-center gap-1"><CloudRain size={11} />{w.rainProbability}%</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---- Muslim Friendly Section ----
const MuslimFriendlySection = ({ t, language }) => (
  <section className="py-20 bg-maroon relative overflow-hidden">
    {/* Pucuk rebung ornament */}
    <PucukRebung className="top-0 left-0 w-72 h-24" color="#D4AF37" opacity={0.12} />
    <PucukRebung className="top-0 right-0 w-72 h-24 scale-x-[-1]" color="#D4AF37" opacity={0.12} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <GoldAccent />
          <h2 className="text-3xl font-bold text-white mb-4">{t('home', 'muslimTitle')}</h2>
          <p className="text-white/75 leading-relaxed mb-8">{t('home', 'muslimSubtitle')}</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <Mosque size={22} />, label: t('nav', 'mosques'), path: '/mosques' },
              { icon: <Navigation2 size={22} />, label: t('nav', 'qibla'), path: '/qibla' },
              { icon: <Clock3 size={22} />, label: t('nav', 'prayerTimes'), path: '/prayer-times' },
              { icon: <Utensils size={22} />, label: language === 'id' ? 'Kuliner Halal' : 'Halal Food', path: '/culinary' },
            ].map(item => (
              <Link key={item.path} to={item.path}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 transition-all group">
                <span className="text-gold">{item.icon}</span>
                <span className="text-white font-medium text-sm">{item.label}</span>
                <ChevronRight size={14} className="text-white/50 ml-auto group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="bg-white/10 border border-white/20 rounded-2xl p-8 text-center relative overflow-hidden">
            <PucukRebung className="bottom-0 left-0 w-full h-16" color="#D4AF37" opacity={0.15} />
            <Mosque size={56} className="mx-auto mb-4 text-gold" aria-hidden="true" />
            <div className="text-white font-bold text-xl mb-2">
              {language === 'id' ? 'Sumatera Barat' : 'West Sumatra'}
            </div>
            <div className="text-white/70 text-sm mb-6">
              {language === 'id' ? 'Provinsi dengan budaya Islam yang kuat' : 'Province with strong Islamic culture'}
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: '9+', label: language === 'id' ? 'Masjid Utama' : 'Major Mosques' },
                { value: '100%', label: 'Halal' },
                { value: '5x', label: language === 'id' ? 'Waktu Salat' : 'Prayer Times' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-gold font-bold text-xl">{s.value}</div>
                  <div className="text-white/60 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ---- Events Preview ----
const EventsPreview = ({ t, language }) => {
  const upcomingEvents = getUpcomingEvents();
  return (
    <section className="py-16 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeading
            title={t('home', 'eventsTitle')}
            subtitle={t('home', 'eventsSubtitle')}
          />
          <Link to="/events" className="hidden sm:inline-flex items-center gap-1 min-h-11 text-maroon text-sm font-medium hover:underline mb-10">
            {t('home', 'viewAll')} <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {upcomingEvents.slice(0, 3).map(event => (
            <Link key={event.id} to="/events" className="card group p-0 overflow-hidden hover:border-gold border border-cream-200">
              {/* Event image */}
              <div className="aspect-video relative overflow-hidden bg-cream-200">
                {event.image ? (
                  <img src={event.image} alt=""
                    loading="lazy" decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center ${event.isIslamic ? 'bg-gradient-to-br from-green-900/40 to-charcoal' : 'bg-gradient-to-br from-amber-900/30 to-charcoal'}`}>
                    <div className="text-gold">{event.isIslamic ? <Moon size={40} /> : <Theater size={40} />}</div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white font-bold text-sm line-clamp-1">{event.name[language]}</div>
                  <div className="text-gold/80 text-xs mt-0.5 flex items-center gap-1">
                    <Calendar size={10} /> {event.date[language]}
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className={`badge text-xs ${event.isIslamic ? 'bg-green-500/80 text-white' : 'bg-amber-500/80 text-white'}`}>
                    {event.isIslamic ? (language === 'id' ? 'Islami' : 'Islamic') : (language === 'id' ? 'Budaya' : 'Cultural')}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-gray-700 line-clamp-2">{event.description[language]}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-gray-600">
                  <MapPin size={10} className="text-maroon" />{event.region}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---- Recommended Section ----
const RecommendedSection = ({ t }) => {
  const featured = getFeaturedDestinations();
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeading
            title={t('home', 'recommendedTitle')}
            subtitle={t('home', 'recommendedSubtitle')}
          />
          <Link to="/destinations" className="hidden sm:inline-flex items-center gap-1 min-h-11 text-maroon text-sm font-medium hover:underline mb-10">
            {t('home', 'viewAll')} <ChevronRight size={14} />
          </Link>
        </div>
        <div className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scroll-x">
          {featured.slice(0, 8).map(dest => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
        <div className="text-center mt-6 sm:hidden">
          <Link to="/destinations" className="text-maroon text-sm font-medium hover:underline">
            {t('home', 'viewAll')} →
          </Link>
        </div>
      </div>
    </section>
  );
};

// ---- Trip Planner CTA ----
const TripPlannerCTA = ({ t, language }) => (
  <section className="py-20 bg-charcoal relative overflow-hidden">
    {/* Pucuk rebung ornament */}
    <PucukRebung className="bottom-0 left-0 w-full h-20" color="#D4AF37" opacity={0.06} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="bg-gradient-to-r from-maroon/30 via-charcoal/50 to-maroon/20 border border-white/10 rounded-2xl p-10 lg:p-16 text-center relative overflow-hidden">
        {/* Marawa color bars */}
        <div className="absolute top-0 left-0 right-0 h-1 flex">
          <div className="flex-1 bg-maroon" />
          <div className="flex-1 bg-gold" />
          <div className="flex-1 bg-white/30" />
        </div>
        <GoldAccent center={true} />
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{t('home', 'plannerTitle')}</h2>
        <p className="text-cream-300 mb-8 max-w-xl mx-auto">{t('home', 'plannerSubtitle')}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/planner" className="btn-secondary text-base px-8 py-3.5">
            {t('home', 'plannerCTA')} <ArrowRight size={18} />
          </Link>
        </div>
        {/* Integration links */}
        <div className="flex flex-wrap justify-center gap-4 mt-8 pt-8 border-t border-white/10">
          {[
            { label: language === 'id' ? 'Hotel' : 'Hotels', path: '/hotels', icon: <Building2 size={14} /> },
            { label: language === 'id' ? 'Trip' : 'Trips', path: '/trips', icon: <Package size={14} /> },
            { label: language === 'id' ? 'Cuaca' : 'Weather', path: '/weather', icon: <CloudSun size={14} /> },
            { label: language === 'id' ? 'Masjid' : 'Mosques', path: '/mosques', icon: <Mosque size={14} /> },
            { label: language === 'id' ? 'Event' : 'Events', path: '/events', icon: <Theater size={14} /> },
          ].map(item => (
            <Link key={item.path} to={item.path}
              className="flex items-center gap-1.5 text-sm text-cream-300 hover:text-gold transition-colors">
              <span aria-hidden="true">{item.icon}</span> {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ---- Main Home Page ----
const Home = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: '',
    description:
      language === 'id'
        ? 'Jelajahi destinasi wisata terbaik Sumatera Barat: alam, budaya Minangkabau, kuliner halal, hotel, dan layanan ramah Muslim (masjid, kiblat, jadwal salat). Rencanakan perjalanan impianmu bersama RANA WAY.'
        : 'Explore the best destinations in West Sumatra: nature, Minangkabau culture, halal cuisine, hotels, and Muslim-friendly services (mosques, qibla, prayer times). Plan your dream trip with RANA WAY.',
  });

  // JSON-LD WebSite + Organization for rich search results
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'RANA WAY',
      alternateName: 'RANA WAY — Your Way to Explore West Sumatra',
      url: 'https://rana-way.vercel.app/',
      description:
        language === 'id'
          ? 'Portal pariwisata Sumatera Barat ramah Muslim: destinasi, kuliner halal, hotel, masjid, kiblat, dan jadwal salat.'
          : 'Muslim-friendly West Sumatra travel portal: destinations, halal cuisine, hotels, mosques, qibla, and prayer times.',
      inLanguage: ['id', 'en'],
    };
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, [language]);
  return (
    <div>
      <Hero />
      {/* GonjongDivider: Hero (charcoal) → RecommendedSection (white) */}
      <GonjongDivider color="#ffffff" />
      <RecommendedSection t={t} />
      {/* GonjongDivider: white → RANA WAY'S (charcoal) */}
      <GonjongDivider color="#2C2C2C" />
      <RanaWaysSection t={t} language={language} />
      {/* GonjongDivider: charcoal → SmartMap (cream) */}
      <GonjongDivider color="#FAF6EE" />
      <SmartMapSection t={t} />
      <WeatherPreview t={t} language={language} />
      <EventsPreview t={t} language={language} />
      {/* GonjongDivider: cream/white → Muslim (maroon) */}
      <GonjongDivider color="#8B1A1A" />
      <MuslimFriendlySection t={t} language={language} />
      {/* GonjongDivider: maroon → TripPlanner (charcoal) */}
      <GonjongDivider color="#2C2C2C" />
      <TripPlannerCTA t={t} language={language} />
    </div>
  );
};

export default Home;
