import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Globe, Navigation, Clock, Mosque, Calendar, Building2, Package, Compass } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import logoImg from '../../assets/logo/image.png';

const Footer = () => {
  const { t, language, toggleLanguage } = useLanguage();

  return (
    <footer className="bg-charcoal text-white">
      {/* Gold accent line */}
      <div className="h-1 bg-gradient-to-r from-maroon via-gold to-maroon" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img src={logoImg} alt="RANA WAY" className="h-12 w-auto object-contain brightness-0 invert" />
            </div>
            <p className="text-cream-300 text-sm leading-relaxed mb-4">
              {t('footer', 'tagline')}
            </p>
            <div className="flex items-center gap-1 text-xs text-cream-400">
              <MapPin size={12} className="text-gold" />
              <span>Sumatera Barat, Indonesia</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              {t('footer', 'explore')}
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: t('nav', 'explore'), path: '/explore', icon: <Compass size={13} /> },
                { label: t('nav', 'ranaways'), path: '/rana-ways', icon: <Globe size={13} /> },
                { label: t('nav', 'destinations'), path: '/destinations', icon: <MapPin size={13} /> },
                { label: t('nav', 'culinary'), path: '/culinary', icon: <span>🍛</span> },
                { label: t('nav', 'events'), path: '/events', icon: <Calendar size={13} /> },
              ].map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="flex items-center gap-2 text-cream-300 hover:text-gold transition-colors text-sm group">
                    <span className="text-gold/60 group-hover:text-gold transition-colors">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Muslim-Friendly */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              Muslim-Friendly
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: t('nav', 'mosques'), path: '/mosques', icon: <Mosque size={13} /> },
                { label: t('nav', 'qibla'), path: '/qibla', icon: <Navigation size={13} /> },
                { label: t('nav', 'prayerTimes'), path: '/prayer-times', icon: <Clock size={13} /> },
                { label: t('nav', 'hotels'), path: '/hotels', icon: <Building2 size={13} /> },
                { label: t('nav', 'trips'), path: '/trips', icon: <Package size={13} /> },
              ].map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="flex items-center gap-2 text-cream-300 hover:text-gold transition-colors text-sm group">
                    <span className="text-gold/60 group-hover:text-gold transition-colors">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              {t('footer', 'plan')}
            </h3>
            <ul className="space-y-2.5 mb-6">
              {[
                { label: t('nav', 'planner'), path: '/planner', icon: <Calendar size={13} /> },
                { label: t('nav', 'aiAssistant'), path: '/ai-assistant', icon: <span>🤖</span> },
                { label: language === 'id' ? 'Cuaca' : 'Weather', path: '/weather', icon: <span>🌤️</span> },
                { label: language === 'id' ? 'Ulasan' : 'Reviews', path: '/reviews', icon: <span>⭐</span> },
              ].map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="flex items-center gap-2 text-cream-300 hover:text-gold transition-colors text-sm group">
                    <span className="text-gold/60 group-hover:text-gold transition-colors">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Language */}
            <div>
              <p className="text-xs text-cream-400 uppercase tracking-wider mb-2">{t('nav', 'language')}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => language !== 'id' && toggleLanguage()}
                  className={`px-3 py-1.5 text-xs rounded font-medium transition-all ${language === 'id' ? 'bg-gold text-charcoal' : 'text-cream-300 hover:text-white border border-cream-600'}`}
                >
                  🇮🇩 Indonesia
                </button>
                <button
                  onClick={() => language !== 'en' && toggleLanguage()}
                  className={`px-3 py-1.5 text-xs rounded font-medium transition-all ${language === 'en' ? 'bg-gold text-charcoal' : 'text-cream-300 hover:text-white border border-cream-600'}`}
                >
                  🇬🇧 English
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-400 text-xs">{t('footer', 'copyright')}</p>
          <p className="text-cream-400 text-xs flex items-center gap-1">
            {t('footer', 'madeWith')} <span className="text-maroon-400">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
