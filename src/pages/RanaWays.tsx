import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { categoryMap } from '../data/recommendations';
import { destinations } from '../data/destinations';
import { formatRating } from '../utils/helpers';

const RanaWays = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: "RANA WAY'S",
    description: language === 'id' ? 'Enam gaya jelajah Sumatera Barat: Nature Explorer, Culture Seeker, Food Hunter, dan lainnya.' : 'Six ways to explore West Sumatra: Nature Explorer, Culture Seeker, Food Hunter, and more.',
  });


  const categoryDetails = {
    nature: {
      highlights: ['Danau Maninjau', 'Lembah Harau', 'Kawasan Mandeh', 'Gunung Talamau'],
      regions: ['Kabupaten Agam', 'Kabupaten Lima Puluh Kota', 'Kabupaten Pesisir Selatan', 'Kabupaten Solok'],
    },
    culture: {
      highlights: ['Istano Basa Pagaruyung', 'Jam Gadang', 'Nagari Pariangan', 'Seribu Rumah Gadang'],
      regions: ['Kabupaten Tanah Datar', 'Kota Bukittinggi', 'Kabupaten Solok Selatan', 'Kota Sawahlunto'],
    },
    culinary: {
      highlights: ['Sate Mak Syukur', 'Nasi Kapau', 'Itiak Lado Mudo', 'Rendang Padang'],
      regions: ['Kota Padang Panjang', 'Kota Bukittinggi', 'Kabupaten Agam', 'Kota Padang'],
    },
    shopping: {
      highlights: ['Aur Kuning Bukittinggi', 'Pasar Atas', 'Songket Pandai Sikek', 'Produk UMKM'],
      regions: ['Kota Bukittinggi', 'Kabupaten Tanah Datar', 'Kota Padang'],
    },
    adventure: {
      highlights: ['Surfing Mentawai', 'Paralayang Puncak Lawang', 'Rafting Batang Anai', 'Trekking Harau'],
      regions: ['Kepulauan Mentawai', 'Kabupaten Agam', 'Kabupaten Padang Pariaman', 'Kabupaten Lima Puluh Kota'],
    },
    experience: {
      highlights: ['Pacu Jawi', 'Festival Tabuik', 'Randai', 'Mauluik Gadang'],
      regions: ['Kabupaten Tanah Datar', 'Kota Pariaman', 'Kota Bukittinggi', 'Kabupaten Padang Pariaman'],
    },
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-charcoal text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212,175,55,0.4) 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="gold-line mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">RANA WAY'S</h1>
          <p className="text-cream-300 text-lg max-w-2xl mx-auto">
            {language === 'id' ? 'Enam cara unik untuk menjelajahi keindahan Sumatera Barat' : 'Six unique ways to explore the beauty of West Sumatra'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {Object.entries(categoryMap).map(([key, cat], index) => {
            const details = categoryDetails[key as keyof typeof categoryDetails] || { highlights: [], regions: [] };
            const catDestinations = destinations.filter(d => d.category === key).sort((a, b) => b.rating - a.rating).slice(0, 4);
            const isEven = index % 2 === 0;

            return (
              <div key={key} className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:direction-rtl' : ''}`}>
                <div className={!isEven ? 'lg:order-2' : ''}>
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span className="text-5xl">{cat.icon}</span>
                    <div>
                      <div className="gold-line mb-2" />
                      <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">{cat[language as 'id' | 'en'] || cat.id}</h2>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{cat.description[language as 'id' | 'en']}</p>

                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-3">
                      {language === 'id' ? 'Highlight' : 'Highlights'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {details.highlights.map(h => (
                        <span key={h} className="tag">{h}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-3">
                      {language === 'id' ? 'Wilayah Terbaik' : 'Best Regions'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {details.regions.map(r => (
                        <span key={r} className="badge badge-maroon">{r}</span>
                      ))}
                    </div>
                  </div>

                  <Link to={`/explore?category=${key}`} className="btn-primary">
                    {language === 'id' ? `Jelajahi ${cat[language as 'id' | 'en'] || cat.id}` : `Explore ${cat.en}`}
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className={!isEven ? 'lg:order-1' : ''}>
                  {catDestinations.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {catDestinations.map(dest => (
                        <Link key={dest.id} to={`/destinations/${dest.id}`}
                          className="bg-cream rounded-xl p-4 hover:bg-cream-200 transition-all border border-cream-200 hover:border-maroon/30 group">
                          <div className="text-3xl mb-2">{cat.icon}</div>
                          <h4 className="font-semibold text-charcoal text-sm group-hover:text-maroon transition-colors line-clamp-1">{dest.name}</h4>
                          <p className="text-xs text-gray-700 mt-0.5 line-clamp-1">{dest.region}</p>
                          <div className="flex items-center gap-1 mt-2">
                            <span className="text-gold text-xs">★</span>
                            <span className="text-xs font-medium">{formatRating(dest.rating)}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-cream rounded-2xl p-8 text-center border border-cream-200">
                      <div className="text-6xl mb-4">{cat.icon}</div>
                      <div className="text-charcoal font-medium">{cat[language as 'id' | 'en'] || cat.id}</div>
                      <div className="text-gray-700 text-sm mt-2">{cat.description[language as 'id' | 'en']}</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RanaWays;
