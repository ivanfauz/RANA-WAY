import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, Search, MapPin, Building2, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';

const NotFound: React.FC = () => {
  const { language } = useLanguage();
  // Soft 404 → tell crawlers not to index this page (WCAG/SEO best practice)
  useSEO({
    title: language === 'id' ? 'Halaman Tidak Ditemukan' : 'Page Not Found',
    description:
      language === 'id'
        ? 'Halaman yang kamu cari tidak ditemukan. Jelajahi destinasi, hotel, dan kuliner halal Sumatera Barat di RANA WAY.'
        : 'The page you are looking for was not found. Explore destinations, hotels, and halal cuisine in West Sumatra on RANA WAY.',
  });

  useEffect(() => {
    // robots noindex for unknown routes (soft 404)
    let el = document.head.querySelector<HTMLMetaElement>('meta[name="robots"][data-nf]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', 'robots');
      el.setAttribute('data-nf', '1');
      document.head.appendChild(el);
    }
    el.setAttribute('content', 'noindex, follow');
    return () => { el?.remove(); };
  }, []);

  const popularLinks = [
    { to: '/destinations', label: language === 'id' ? 'Destinasi' : 'Destinations', icon: <MapPin size={16} /> },
    { to: '/hotels', label: language === 'id' ? 'Hotel' : 'Hotels', icon: <Building2 size={16} /> },
    { to: '/planner', label: language === 'id' ? 'Rencanakan Perjalanan' : 'Trip Planner', icon: <Calendar size={16} /> },
  ];

  return (
    <div className="pt-16 min-h-[70vh] flex items-center justify-center bg-cream-50">
      <div className="max-w-lg mx-auto px-4 text-center py-16">
        <p className="text-maroon font-bold text-7xl mb-4">404</p>
        <h1 className="text-2xl font-bold text-charcoal mb-3">
          {language === 'id' ? 'Halaman tidak ditemukan' : 'Page not found'}
        </h1>
        <p className="text-gray-600 mb-8">
          {language === 'id'
            ? 'Tautan yang kamu buka mungkin salah ketik atau sudah dipindah. Coba cari destinasi atau kembali ke beranda.'
            : 'The link you followed may be mistyped or has moved. Try searching for a destination or head back home.'}
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-2 mb-8"
          role="search"
        >
          <label htmlFor="nf-search" className="sr-only">
            {language === 'id' ? 'Cari' : 'Search'}
          </label>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" />
            <input
              id="nf-search"
              type="text"
              placeholder={language === 'id' ? 'Cari destinasi...' : 'Search destinations...'}
              className="input-field pl-10 text-sm"
            />
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-3">
          {popularLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="btn-outline text-sm py-2.5"
            >
              {l.icon}
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotFound;
