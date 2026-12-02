import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, Search, Globe, ChevronDown, MapPin, Utensils,
  Building2, Package, Calendar, Map, Bot, Compass, Mosque,
  Clock, Navigation, Home
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { destinations } from '../../data/destinations';
import { culinary } from '../../data/culinary';
import { hotels } from '../../data/hotels';
import logoImg from '../../assets/logo/image.png';

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { searchQuery, setSearchQuery } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);
  const drawerRef = useRef(null);
  const hamburgerRef = useRef(null);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Close dropdowns on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  // Mobile drawer: Escape to close, background scroll lock, focus management
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Move focus into drawer
    const firstFocusable = drawerRef.current?.querySelector('button, a, input');
    firstFocusable?.focus();
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchResults([]);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query.length < 2) { setSearchResults([]); return; }
    const q = query.toLowerCase();
    const results = [];
    destinations.filter(d => d.name.toLowerCase().includes(q)).slice(0, 3).forEach(d =>
      results.push({ ...d, resultType: 'destination', path: `/destinations/${d.id}` })
    );
    culinary.filter(c => c.name.toLowerCase().includes(q)).slice(0, 2).forEach(c =>
      results.push({ ...c, resultType: 'culinary', path: `/culinary/${c.id}` })
    );
    hotels.filter(h => h.name.toLowerCase().includes(q)).slice(0, 2).forEach(h =>
      results.push({ ...h, resultType: 'hotel', path: `/hotels/${h.id}` })
    );
    setSearchResults(results.slice(0, 6));
  }, [setSearchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchResults([]);
    }
  };

  const navBg = isScrolled || !isHome
    ? 'bg-white shadow-sm border-b border-cream-200'
    : 'bg-transparent';

  const textColor = isScrolled || !isHome ? 'text-charcoal' : 'text-white';

  const navLinks = [
    { label: t('nav', 'explore'), path: '/explore', icon: <Compass size={15} /> },
    { label: t('nav', 'ranaways'), path: '/rana-ways', icon: <Map size={15} /> },
    {
      label: t('nav', 'destinations'), path: '/destinations', icon: <MapPin size={15} />,
      dropdown: [
        { label: t('nav', 'destinations'), path: '/destinations', icon: <MapPin size={14} /> },
        { label: t('nav', 'culinary'), path: '/culinary', icon: <Utensils size={14} /> },
        { label: t('nav', 'events'), path: '/events', icon: <Calendar size={14} /> },
      ]
    },
    {
      label: t('nav', 'hotels'), path: '/hotels', icon: <Building2 size={15} />,
      dropdown: [
        { label: t('nav', 'hotels'), path: '/hotels', icon: <Building2 size={14} /> },
        { label: t('nav', 'trips'), path: '/trips', icon: <Package size={14} /> },
      ]
    },
    {
      label: t('nav', 'muslimFriendly'), path: '/mosques', icon: <Mosque size={15} />,
      dropdown: [
        { label: t('nav', 'mosques'), path: '/mosques', icon: <Mosque size={14} /> },
        { label: t('nav', 'qibla'), path: '/qibla', icon: <Navigation size={14} /> },
        { label: t('nav', 'prayerTimes'), path: '/prayer-times', icon: <Clock size={14} /> },
      ]
    },
    { label: t('nav', 'planner'), path: '/planner', icon: <Calendar size={15} /> },
  ];

  return (
    <>
      {/* Skip to content — first focusable element (WCAG 2.4.1) */}
      <a href="#main-content" className="skip-link">
        {language === 'id' ? 'Lompat ke konten' : 'Skip to content'}
      </a>

      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${navBg}`} aria-label="Main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0 min-h-11" aria-label="RANA WAY — Beranda">
              <img
                src={logoImg}
                alt=""
                className={`h-10 w-auto object-contain transition-all duration-300 ${isScrolled || !isHome ? '' : 'brightness-0 invert'}`}
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {navLinks.map((link) => (
                <div key={link.path} className="relative">
                  {link.dropdown ? (
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === link.path ? null : link.path)}
                      aria-expanded={activeDropdown === link.path}
                      aria-haspopup="true"
                      className={`flex items-center gap-1.5 px-3 py-2 rounded text-sm font-medium transition-colors duration-200
                        ${textColor} hover:text-maroon hover:bg-maroon/5
                        ${location.pathname.startsWith(link.path) ? 'text-maroon' : ''}`}
                    >
                      {link.label}
                      <ChevronDown size={13} className={`transition-transform ${activeDropdown === link.path ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      aria-current={location.pathname === link.path ? 'page' : undefined}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded text-sm font-medium transition-colors duration-200
                        ${textColor} hover:text-maroon hover:bg-maroon/5
                        ${location.pathname === link.path ? 'text-maroon' : ''}`}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.dropdown && activeDropdown === link.path && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-lg border border-cream-200 py-1 animate-slide-down">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors"
                        >
                          <span className="text-maroon" aria-hidden="true">{item.icon}</span>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className={`p-2.5 rounded-lg transition-colors ${textColor} hover:bg-white/10 hover:text-maroon`}
                  aria-label={searchOpen ? (language === 'id' ? 'Tutup pencarian' : 'Close search') : (language === 'id' ? 'Buka pencarian' : 'Open search')}
                  aria-expanded={searchOpen}
                >
                  <Search size={18} aria-hidden="true" />
                </button>
                {searchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-cream-200 p-3 animate-slide-down">
                    <form onSubmit={handleSearchSubmit} role="search">
                      <div className="flex items-center gap-2 border border-cream-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-maroon focus-within:border-transparent">
                        <Search size={16} className="text-gray-700 flex-shrink-0" aria-hidden="true" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
                          placeholder={t('nav', 'search')}
                          aria-label={language === 'id' ? 'Cari destinasi, kuliner, hotel' : 'Search destinations, culinary, hotels'}
                          className="flex-1 text-sm outline-none text-charcoal placeholder-gray-500 bg-transparent"
                          autoFocus
                        />
                        {searchQuery && (
                          <button type="button" onClick={() => { setSearchQuery(''); setSearchResults([]); }} className="text-gray-700 hover:text-charcoal" aria-label={language === 'id' ? 'Bersihkan pencarian' : 'Clear search'}>
                            <X size={14} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </form>
                    {searchResults.length > 0 && (
                      <div className="mt-2 divide-y divide-cream-100">
                        {searchResults.map((result) => (
                          <Link
                            key={result.id}
                            to={result.path}
                            onClick={() => { setSearchOpen(false); setSearchResults([]); }}
                            className="flex items-center gap-3 py-2.5 px-1 hover:bg-cream rounded-lg transition-colors"
                          >
                            <div className="w-8 h-8 bg-cream-200 rounded flex items-center justify-center text-xs" aria-hidden="true">
                              {result.resultType === 'destination' ? '📍' : result.resultType === 'culinary' ? '🍛' : '🏨'}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-charcoal">{result.name}</div>
                              <div className="text-xs text-gray-600">{result.region}</div>
                            </div>
                          </Link>
                        ))}
                        <button
                          onClick={handleSearchSubmit}
                          className="w-full text-center text-sm text-maroon font-medium py-2.5 hover:bg-cream-100 rounded transition-colors mt-1"
                        >
                          {language === 'id' ? `Lihat semua hasil untuk "${searchQuery}"` : `See all results for "${searchQuery}"`}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Language Toggle */}
              <button
                onClick={toggleLanguage}
                className={`hidden lg:flex items-center gap-1.5 px-3 min-h-11 rounded-lg text-sm font-medium border transition-all duration-200
                  ${isScrolled || !isHome
                    ? 'border-cream-300 text-charcoal hover:border-maroon hover:text-maroon'
                    : 'border-white/30 text-white hover:border-white hover:bg-white/10'}`}
                aria-label={`Switch to ${language === 'id' ? 'English' : 'Indonesia'}`}
              >
                <Globe size={14} aria-hidden="true" />
                <span>{language === 'id' ? 'EN' : 'ID'}</span>
              </button>

              {/* Mobile menu toggle */}
              <button
                ref={hamburgerRef}
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2.5 rounded-lg transition-colors ${textColor} hover:bg-white/10`}
                aria-label={mobileOpen ? (language === 'id' ? 'Tutup menu' : 'Close menu') : (language === 'id' ? 'Buka menu' : 'Open menu')}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu — dialog pattern: Escape close, scroll lock, focus management */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" id="mobile-menu" role="dialog" aria-modal="true" aria-label={language === 'id' ? 'Menu navigasi' : 'Navigation menu'}>
          <div className="absolute inset-0 bg-black/50" onClick={() => { setMobileOpen(false); hamburgerRef.current?.focus(); }} aria-hidden="true" />
          <div ref={drawerRef} className="absolute top-0 right-0 bottom-0 w-72 bg-white shadow-2xl overflow-y-auto animate-slide-down">
            <div className="flex items-center justify-between p-5 border-b border-cream-200">
              <img src={logoImg} alt="RANA WAY" className="h-9 w-auto object-contain" />
              <button onClick={() => { setMobileOpen(false); hamburgerRef.current?.focus(); }} className="p-2.5 hover:bg-cream rounded-lg" aria-label={language === 'id' ? 'Tutup menu' : 'Close menu'}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Search */}
            <div className="p-4 border-b border-cream-100">
              <form onSubmit={(e) => { handleSearchSubmit(e); setMobileOpen(false); }} role="search">
                <label htmlFor="drawer-search" className="sr-only">{t('nav', 'search')}</label>
                <div className="flex items-center gap-2 border border-cream-300 rounded-lg px-3 py-2.5">
                  <Search size={16} className="text-gray-700" aria-hidden="true" />
                  <input
                    id="drawer-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder={t('nav', 'search')}
                    className="flex-1 text-sm outline-none text-charcoal placeholder-gray-500 bg-transparent"
                  />
                </div>
              </form>
            </div>

            {/* Mobile Nav Links — 44px rows */}
            <nav aria-label={language === 'id' ? 'Tautan utama' : 'Main links'}>
              <div className="py-2">
                <Link to="/" className="flex items-center gap-3 px-5 min-h-11 text-sm font-medium text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Home size={16} className="text-maroon" aria-hidden="true" />
                  {t('nav', 'home')}
                </Link>
                <Link to="/explore" className="flex items-center gap-3 px-5 min-h-11 text-sm font-medium text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Compass size={16} className="text-maroon" aria-hidden="true" />
                  {t('nav', 'explore')}
                </Link>
                <Link to="/rana-ways" className="flex items-center gap-3 px-5 min-h-11 text-sm font-medium text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Map size={16} className="text-maroon" aria-hidden="true" />
                  {t('nav', 'ranaways')}
                </Link>

                <div className="px-5 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider mt-2">
                  {language === 'id' ? 'Destinasi' : 'Destinations'}
                </div>
                <Link to="/destinations" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <MapPin size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'destinations')}
                </Link>
                <Link to="/culinary" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Utensils size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'culinary')}
                </Link>
                <Link to="/hotels" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Building2 size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'hotels')}
                </Link>
                <Link to="/trips" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Package size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'trips')}
                </Link>
                <Link to="/events" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Calendar size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'events')}
                </Link>

                <div className="px-5 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider mt-2">
                  Muslim-Friendly
                </div>
                <Link to="/mosques" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Mosque size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'mosques')}
                </Link>
                <Link to="/qibla" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Navigation size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'qibla')}
                </Link>
                <Link to="/prayer-times" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Clock size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'prayerTimes')}
                </Link>

                <div className="px-5 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider mt-2">
                  {language === 'id' ? 'Rencanakan' : 'Plan'}
                </div>
                <Link to="/planner" className="flex items-center gap-3 px-5 min-h-11 text-sm text-charcoal hover:bg-cream hover:text-maroon transition-colors" onClick={() => setMobileOpen(false)}>
                  <Calendar size={15} className="text-maroon" aria-hidden="true" /> {t('nav', 'planner')}
                </Link>
              </div>
            </nav>

            {/* Mobile Bottom Actions */}
            <div className="p-4 border-t border-cream-200 space-y-3 mt-4">
              <Link to="/ai-assistant" onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full min-h-11 bg-maroon text-white rounded-lg font-medium text-sm hover:bg-maroon-700 transition-colors">
                <Bot size={16} aria-hidden="true" />
                {t('nav', 'aiAssistant')}
              </Link>
              <button onClick={() => { toggleLanguage(); setMobileOpen(false); }}
                className="flex items-center justify-center gap-2 w-full min-h-11 border border-cream-300 text-charcoal rounded-lg font-medium text-sm hover:border-maroon hover:text-maroon transition-colors">
                <Globe size={16} aria-hidden="true" />
                {language === 'id' ? 'Switch to English' : 'Ganti ke Indonesia'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
