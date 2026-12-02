import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Mosque, Calendar, Menu, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Mobile bottom navigation — 5 primary destinations in thumb zone.
 * Reduces Hick's law decision cost from 14 drawer items to 5.
 */
const BottomNav = () => {
  const { language } = useLanguage();
  const location = useLocation();

  const items = [
    { to: '/destinations', label: language === 'id' ? 'Jelajah' : 'Explore', icon: <Compass size={20} /> },
    { to: '/mosques', label: language === 'id' ? 'Masjid' : 'Mosques', icon: <Mosque size={20} /> },
    { to: '/planner', label: language === 'id' ? 'Rencana' : 'Plan', icon: <Calendar size={20} /> },
    { to: '/destinations?kategori=nature', label: language === 'id' ? 'Alam' : 'Nature', icon: <MapPin size={20} /> },
  ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-cream-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]"
      aria-label={language === 'id' ? 'Navigasi bawah' : 'Bottom navigation'}
    >
      <div className="grid grid-cols-5">
        {items.map(item => {
          const active = location.pathname === item.to.split('?')[0];
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-16 text-[10px] font-medium transition-colors ${
                active ? 'text-maroon' : 'text-charcoal hover:text-maroon'
              }`}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
        <Link
          to="/rana-ways"
          aria-current={location.pathname === '/rana-ways' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-16 text-[10px] font-medium transition-colors ${
            location.pathname === '/rana-ways' ? 'text-maroon' : 'text-charcoal hover:text-maroon'
          }`}
        >
          <span aria-hidden="true"><Menu size={20} /></span>
          {language === 'id' ? 'Gaya' : 'Ways'}
        </Link>
      </div>
    </nav>
  );
};

export default BottomNav;
