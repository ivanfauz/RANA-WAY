import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Star, Calendar, Bot, ChevronRight, Wind, Droplets, CloudRain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { destinations, getFeaturedDestinations } from '../data/destinations';
import { regions } from '../data/regions';
import { events, getUpcomingEvents } from '../data/events';
import { weatherData } from '../data/weather';
import { categoryMap } from '../data/recommendations';
import { formatPrice, getWeatherIcon, formatRating } from '../utils/helpers';

// ---- Hero Section ----
const Hero = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { bg: 'from-maroon-900/70 via-charcoal/50 to-transparent', title: 'Danau Maninjau', subtitle: 'Kabupaten Agam', emoji: '🏔️' },
    { bg: 'from-charcoal/70 via-maroon/40 to-transparent', title: 'Lembah Harau', subtitle: 'Lima Puluh Kota', emoji: '🌿' },
    { bg: 'from-maroon/60 via-charcoal/50 to-transparent', title: 'Jam Gadang', subtitle: 'Kota Bukittinggi', emoji: '🕰️' },
    { bg: 'from-charcoal/80 via-maroon-800/40 to-transparent', title: 'Kawasan Mandeh', subtitle: 'Pesisir Selatan', emoji: '🌊' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background visual */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal-dark via-maroon-900/80 to-charcoal">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212,175,55,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Slide indicator */}
      <div className="absolute top-1/3 right-8 lg:right-16 text-center hidden lg:block z-10">
        <div className="text-6xl mb-2 animate-pulse-slow">{slides[currentSlide].emoji}</div>
        <div className="text-white/70 text-sm font-medium">{slides[currentSlide].title}</div>
        <div className="text-gold/70 text-xs">{slides[currentSlide].subtitle}</div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrentSlide(i)}
            className={`transition-all duration-300 rounded-full ${i === currentSlide ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-white/40'}`} />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="max-w-2xl">
          {/* Tagline badge */}
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 text-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <MapPin size={13} />
            <span>Your Way to Explore West Sumatra</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
            {t('home', 'heroTitle')}
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-white/75 leading-relaxed mb-10 animate-fade-in">
            {t('home', 'heroSubtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/explore" className="btn-secondary text-base px-8 py-3.5 justify-center">
              {t('home', 'heroCTA')}
              <ArrowRight size={18} />
            </Link>
            <Link to="/planner" className="btn-outline border-white/50 text-white hover:bg-white hover:text-charcoal text-base px-8 py-3.5 justify-center">
              {t('home', 'heroCTAPlanner')}
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 justify-center lg:justify-start">
            {[
              { value: '19', label: 'Wilayah' },
              { value: '100+', label: 'Destinasi' },
              { value: '6', label: "RANA WAY'S" },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-gold">{stat.value}</div>
                <div className="text-white/60 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-white/0 to-white/50" />
        <div className="w-4 h-4 border-2 border-white/40 rounded-full" />
      </div>
    </section>
  );
};

// ---- Section Heading ----
const SectionHeading = ({ title, subtitle, center = false }) => (
  <div className={`mb-10 ${center ? 'text-center' : ''}`}>
    <div className={`gold-line mb-3 ${center ? 'mx-auto' : ''}`} />
    <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">{title}</h2>
    {subtitle && <p className="text-gray-500 mt-2 text-base">{subtitle}</p>}
  </div>
);

// ---- Destination Card ----
const DestinationCard = ({ destination }) => {
  const { language } = useLanguage();
  return (
    <Link to={`/destinations/${destination.id}`} className="card group cursor-pointer flex-shrink-0 w-64 sm:w-auto">
      <div className="aspect-[4/3] relative overflow-hidden bg-cream-200">
        {destination.image ? (
          <img src={destination.image} alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-cream-200 to-cream-300">
            <div className="text-4xl mb-2">
              {destination.category === 'nature' ? '🌿' : destination.category === 'culture' ? '🏛️' : destination.category === 'adventure' ? '🧗' : '📍'}
            </div>
            <div className="text-xs font-medium text-charcoal/60">{destination.name}</div>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className={`badge text-xs ${destination.category === 'nature' ? 'bg-green-100 text-green-700' : destination.category === 'culture' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
            {destination.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-charcoal group-hover:text-maroon transition-colors text-sm line-clamp-1">{destination.name}</h3>
        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
          <MapPin size={11} />
          <span className="line-clamp-1">{destination.region}</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <Star size={11} className="text-gold-400 fill-current" />
            <span className="text-xs font-medium">{formatRating(destination.rating)}</span>
            <span className="text-xs text-gray-400">({destination.reviewCount})</span>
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
    <section className="py-20 bg-charcoal section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="gold-line mx-auto mb-3" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('home', 'ranaWaysTitle')}</h2>
          <p className="text-cream-300 mt-2">{t('home', 'ranaWaysSubtitle')}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map(([key, cat]) => (
            <Link key={key} to={`/explore?category=${key}`}
              className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-gold/30 transition-all duration-300 cursor-pointer">
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-bold text-white text-sm mb-1">{cat[language] || cat.id}</h3>
              <p className="text-cream-400 text-xs leading-relaxed line-clamp-2">{cat.description[language]}</p>
              <div className="mt-4 flex items-center text-gold text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {language === 'id' ? 'Jelajahi' : 'Explore'} <ChevronRight size={13} className="ml-1" />
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/rana-ways" className="btn-secondary">
            {language === 'id' ? 'Lihat Semua Kategori' : 'View All Categories'}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

// ---- Weather Preview ----
const WeatherPreview = ({ t, language }) => {
  const weather = weatherData.slice(0, 4);
  return (
    <section className="py-16 bg-cream section-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="gold-line mb-3" />
            <h2 className="text-2xl font-bold text-charcoal">{t('home', 'weatherTitle')}</h2>
            <p className="text-gray-500 mt-1 text-sm">{t('home', 'weatherSubtitle')}</p>
          </div>
          <Link to="/weather" className="text-maroon text-sm font-medium hover:underline flex items-center gap-1">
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
              <div className="text-sm text-gray-500 mt-0.5">{w.conditionLabel[language]}</div>
              <div className="text-xs font-medium text-charcoal mt-2 line-clamp-1">{w.region}</div>
              <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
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

// ---- Muslim Friendly ----
const MuslimFriendlySection = ({ t, language }) => (
  <section className="py-20 bg-maroon section-maroon">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="gold-line mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">{t('home', 'muslimTitle')}</h2>
          <p className="text-white/75 leading-relaxed mb-8">{t('home', 'muslimSubtitle')}</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '🕌', label: t('nav', 'mosques'), path: '/mosques' },
              { icon: '🧭', label: t('nav', 'qibla'), path: '/qibla' },
              { icon: '🕐', label: t('nav', 'prayerTimes'), path: '/prayer-times' },
              { icon: '🍛', label: language === 'id' ? 'Kuliner Halal' : 'Halal Food', path: '/culinary' },
            ].map(item => (
              <Link key={item.path} to={item.path}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 transition-all group">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-white font-medium text-sm">{item.label}</span>
                <ChevronRight size={14} className="text-white/50 ml-auto group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="bg-white/10 border border-white/20 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">🕌</div>
            <div className="text-white font-bold text-xl mb-2">
              {language === 'id' ? 'Sumatera Barat' : 'West Sumatra'}
            </div>
            <div className="text-white/70 text-sm mb-6">
              {language === 'id' ? 'Provinsi dengan budaya Islam yang kuat' : 'Province with strong Islamic culture'}
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: '9+', label: language === 'id' ? 'Masjid Utama' : 'Major Mosques' },
                { value: '100%', label: language === 'id' ? 'Halal' : 'Halal' },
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

// ---- Trip Planner CTA ----
const TripPlannerCTA = ({ t }) => (
  <section className="py-20 bg-cream">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-charcoal rounded-2xl p-10 lg:p-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212,175,55,0.5) 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="relative z-10">
          <div className="gold-line mx-auto mb-4" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{t('home', 'plannerTitle')}</h2>
          <p className="text-cream-300 mb-8 max-w-xl mx-auto">{t('home', 'plannerSubtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/planner" className="btn-secondary text-base px-8 py-3.5">
              {t('home', 'plannerCTA')} <ArrowRight size={18} />
            </Link>
            <Link to="/ai-assistant" className="flex items-center gap-2 justify-center px-8 py-3.5 border-2 border-white/30 text-white rounded font-semibold hover:bg-white/10 transition-all">
              <Bot size={18} />
              {t('home', 'aiCTA')}
            </Link>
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
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="gold-line mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">{t('home', 'eventsTitle')}</h2>
            <p className="text-gray-500 mt-1">{t('home', 'eventsSubtitle')}</p>
          </div>
          <Link to="/events" className="text-maroon text-sm font-medium hover:underline flex items-center gap-1">
            {t('home', 'viewAll')} <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {upcomingEvents.slice(0, 3).map(event => (
            <Link key={event.id} to={`/events`} className="card group p-6 hover:border-gold border border-cream-200">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-maroon/10 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                  {event.isIslamic ? '🌙' : '🎭'}
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal text-sm group-hover:text-maroon transition-colors line-clamp-1">{event.name[language]}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{event.region}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2 mb-3">{event.description[language]}</p>
              <div className="flex items-center gap-2">
                <Calendar size={12} className="text-maroon" />
                <span className="text-xs text-maroon font-medium">{event.date[language]}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---- Recommended Destinations ----
const RecommendedSection = ({ t, language }) => {
  const featured = getFeaturedDestinations();
  return (
    <section className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="gold-line mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">{t('home', 'recommendedTitle')}</h2>
            <p className="text-gray-500 mt-1">{t('home', 'recommendedSubtitle')}</p>
          </div>
          <Link to="/destinations" className="text-maroon text-sm font-medium hover:underline flex items-center gap-1 hidden sm:flex">
            {t('home', 'viewAll')} <ChevronRight size={14} />
          </Link>
        </div>
        {/* Horizontal scroll on mobile, grid on desktop */}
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

// ---- Smart Map Preview ----
const SmartMapPreview = ({ t, language }) => {
  const highlighted = regions.slice(0, 6);
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="gold-line mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">{t('home', 'smartMapTitle')}</h2>
            <p className="text-gray-500 mt-1">{t('home', 'smartMapSubtitle')}</p>
          </div>
          <Link to="/explore" className="text-maroon text-sm font-medium hover:underline flex items-center gap-1">
            {t('home', 'exploreMap')} <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map placeholder */}
          <div className="bg-cream-100 border-2 border-dashed border-cream-300 rounded-2xl p-8 text-center aspect-[4/3] flex flex-col items-center justify-center">
            <div className="text-5xl mb-4">🗺️</div>
            <div className="text-charcoal font-bold text-lg mb-2">
              {language === 'id' ? 'Peta Interaktif Sumatera Barat' : 'Interactive Map of West Sumatra'}
            </div>
            <div className="text-gray-500 text-sm mb-4">
              {language === 'id' ? '19 Kabupaten/Kota — klik untuk eksplorasi' : '19 Regencies/Cities — click to explore'}
            </div>
            <Link to="/explore" className="btn-primary text-sm">
              {language === 'id' ? 'Buka Peta Interaktif' : 'Open Interactive Map'}
              <ArrowRight size={15} />
            </Link>
          </div>
          {/* Region cards */}
          <div className="grid grid-cols-2 gap-3">
            {highlighted.map(region => (
              <Link key={region.id} to={`/explore?region=${region.id}`}
                className="bg-cream rounded-xl p-4 hover:bg-cream-200 hover:shadow-sm transition-all group border border-cream-200">
                <div className="text-xs font-medium text-maroon mb-1 uppercase tracking-wide">{region.type}</div>
                <div className="font-semibold text-charcoal text-sm group-hover:text-maroon transition-colors line-clamp-1">{region.name}</div>
                <div className="text-xs text-gray-500 mt-1 line-clamp-1">{region.highlights.slice(0, 2).join(', ')}</div>
              </Link>
            ))}
            <Link to="/explore"
              className="bg-maroon rounded-xl p-4 hover:bg-maroon-700 transition-all col-span-2 flex items-center justify-between">
              <span className="text-white font-semibold text-sm">
                {language === 'id' ? 'Jelajahi 19 Wilayah' : 'Explore 19 Regions'}
              </span>
              <ArrowRight size={16} className="text-white" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

// ---- Main Home Page ----
const Home = () => {
  const { t, language } = useLanguage();
  return (
    <div>
      <Hero />
      <RecommendedSection t={t} language={language} />
      <RanaWaysSection t={t} language={language} />
      <SmartMapPreview t={t} language={language} />
      <WeatherPreview t={t} language={language} />
      <EventsPreview t={t} language={language} />
      <MuslimFriendlySection t={t} language={language} />
      <TripPlannerCTA t={t} />
    </div>
  );
};

export default Home;
