import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, ArrowLeft, Calendar, ChevronRight, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useApp } from '../context/AppContext';
import { getDestinationById, destinations } from '../data/destinations';
import { formatRating, getCategoryColors, getCategoryIcon } from '../utils/helpers';

const StarRating = ({ value, onChange = null, size = 'md' }: { value: any; onChange?: any; size?: string }) => {
  const [hover, setHover] = useState(0);
  const sz = size === 'lg' ? 28 : 20;
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => (
        <button key={i} type="button"
          onClick={() => onChange && onChange(i)}
          onMouseEnter={() => onChange && setHover(i)}
          onMouseLeave={() => onChange && setHover(0)}
          className={`transition-colors ${onChange ? 'cursor-pointer' : 'cursor-default'}`}>
          <Star size={sz} className={`${(hover || value) >= i ? 'text-gold fill-current' : 'text-gray-300'} transition-colors`} />
        </button>
      ))}
    </div>
  );
};

const DestinationDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const { addReview, getReviewsForItem, getAverageRating, getTotalReviewCount } = useApp();
  const navigate = useNavigate();

  const destination = getDestinationById(id);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useSEO({
    title: destination?.name ?? 'Destination Detail',
    description:
      language === 'id'
        ? (destination ? `${destination.name} di ${destination.region} � ${destination.description.id}` : 'Detail destinasi wisata Sumatera Barat di RANA WAY.')
        : (destination ? `${destination.name} in ${destination.region} � ${destination.description.en}` : 'West Sumatra destination details on RANA WAY.'),
  });

  // JSON-LD structured data (TouristAttraction) for rich results
  const jsonLd = destination ? {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: destination.name,
    description: destination.description[language],
    image: destination.image,
    address: {
      '@type': 'PostalAddress',
      addressRegion: destination.region,
      addressCountry: 'ID',
    },
    ...(destination.rating ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: destination.rating,
        reviewCount: destination.reviewCount ?? 1,
        bestRating: 5,
      },
    } : {}),
  } : null;

  useEffect(() => {
    if (!jsonLd) return;
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, [jsonLd]);

  if (!destination) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔝</div>
          <h2 className="text-xl font-bold text-charcoal mb-2">{language === 'id' ? 'Destinasi tidak ditemukan' : 'Destination not found'}</h2>
          <Link to="/destinations" className="btn-primary mt-4">{language === 'id' ? 'Kembali ke Destinasi' : 'Back to Destinations'}</Link>
        </div>
      </div>
    );
  }

  const userReviews = getReviewsForItem(destination.id);
  const avgRating = getAverageRating(destination.id, destination.rating);
  const totalReviews = getTotalReviewCount(destination.id, destination.reviewCount);
  const colors = getCategoryColors(destination.category);

  const related = destinations.filter(d => d.regionId === destination.regionId && d.id !== destination.id).slice(0, 3);

  const handleSubmitReview = () => {
    if (rating === 0) { setReviewError(t('review', 'ratingRequired')); return; }
    addReview(destination.id, { rating, text: reviewText });
    setRating(0);
    setReviewText('');
    setReviewSubmitted(true);
    setReviewError('');
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  return (
    <div className="pt-16">
      {/* Back button + breadcrumb */}
      <div className="bg-cream border-b border-cream-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm text-gray-700">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-maroon transition-colors">
            <ArrowLeft size={14} /> {t('common', 'back')}
          </button>
          <ChevronRight size={12} />
          <Link to="/destinations" className="hover:text-maroon">{t('nav', 'destinations')}</Link>
          <ChevronRight size={12} />
          <span className="text-charcoal font-medium line-clamp-1">{destination.name}</span>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-charcoal via-maroon/80 to-charcoal py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212,175,55,0.3) 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className={`badge mb-4 ${colors.bg} ${colors.text}`}>
            {getCategoryIcon(destination.category)} {destination.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">{destination.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
            <span className="flex items-center gap-1.5"><MapPin size={14} />{destination.region}</span>
            <span className="flex items-center gap-1.5">
              <Star size={14} className="text-gold fill-current" />
              <span className="font-semibold text-white">{formatRating(avgRating)}</span>
              <span>({totalReviews} {language === 'id' ? 'ulasan' : 'reviews'})</span>
            </span>
            {destination.muslimFriendly && (
              <span className="flex items-center gap-1.5 text-green-300">🕌 Muslim-Friendly</span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image */}
            <div className="aspect-video rounded-xl overflow-hidden border border-cream-300 bg-cream-200">
              {destination.image ? (
                <img src={destination.image} alt={destination.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-3">{getCategoryIcon(destination.category)}</div>
                    <div className="text-lg font-semibold text-charcoal">{destination.name}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-3 section-heading">
                {language === 'id' ? 'Tentang Destinasi' : 'About This Destination'}
              </h2>
              <p className="text-gray-600 leading-relaxed">{destination.description[language]}</p>
            </div>

            {/* Activities */}
            {destination.activities && destination.activities.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-charcoal mb-4 section-heading">
                  {language === 'id' ? 'Aktivitas' : 'Activities'}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {destination.activities.map(activity => (
                    <span key={activity} className="px-3 py-1.5 bg-cream rounded-full text-sm text-charcoal border border-cream-300">
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {destination.tags && destination.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {destination.tags.map(tag => (
                  <span key={tag} className="tag">#{tag}</span>
                ))}
              </div>
            )}

            {/* Reviews */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-6 section-heading">{t('review', 'title')}</h2>

              {/* Rating summary */}
              <div className="flex items-center gap-6 bg-cream rounded-xl p-5 mb-6 border border-cream-200">
                <div className="text-center">
                  <div className="text-4xl font-bold text-charcoal">{formatRating(avgRating)}</div>
                  <StarRating value={Math.round(parseFloat(String(avgRating)))} size="sm" />
                  <div className="text-xs text-gray-700 mt-1">{totalReviews} {language === 'id' ? 'ulasan' : 'reviews'}</div>
                </div>
              </div>

              {/* Write review */}
              <div className="bg-white border border-cream-200 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-charcoal mb-4">{t('review', 'writeReview')}</h3>
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-2 block">{t('review', 'yourRating')}</label>
                  <StarRating value={rating} onChange={setRating} size="lg" />
                  {reviewError && <p className="text-red-500 text-xs mt-1">{reviewError}</p>}
                </div>
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-2 block">{t('review', 'yourReview')}</label>
                  <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                    placeholder={t('review', 'reviewPlaceholder')}
                    rows={3} className="input-field resize-none" />
                </div>
                <button onClick={handleSubmitReview} className="btn-primary text-sm">
                  {t('review', 'submitReview')}
                </button>
                {reviewSubmitted && (
                  <p className="text-green-600 text-sm mt-2 flex items-center gap-1">✓ {t('review', 'reviewSubmitted')}</p>
                )}
              </div>

              {/* Review list */}
              {userReviews.length > 0 && (
                <div className="space-y-4">
                  {userReviews.map(review => (
                    <div key={review.id} className="bg-cream rounded-xl p-5 border border-cream-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-charcoal text-sm">{review.author}</div>
                        <StarRating value={review.rating} size="sm" />
                      </div>
                      {review.text && <p className="text-gray-600 text-sm">{review.text}</p>}
                      <p className="text-gray-600 text-xs mt-2">{new Date(review.date).toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US')}</p>
                    </div>
                  ))}
                </div>
              )}

              {userReviews.length === 0 && (
                <p className="text-gray-600 text-sm text-center py-4">{t('review', 'noReviews')}</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Quick info */}
            <div className="bg-white rounded-xl border border-cream-200 p-5">
              <h3 className="font-semibold text-charcoal mb-4">{language === 'id' ? 'Informasi' : 'Information'}</h3>
              <div className="space-y-3 text-sm">
                {destination.bestTime && (
                  <div className="flex items-start gap-3">
                    <Calendar size={15} className="text-maroon mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-gray-700 text-xs">{language === 'id' ? 'Waktu Terbaik' : 'Best Time'}</div>
                      <div className="text-charcoal font-medium">{destination.bestTime[language]}</div>
                    </div>
                  </div>
                )}
                {destination.duration && (
                  <div className="flex items-start gap-3">
                    <Clock size={15} className="text-maroon mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-gray-700 text-xs">{language === 'id' ? 'Estimasi Durasi' : 'Estimated Duration'}</div>
                      <div className="text-charcoal font-medium">{destination.duration[language]}</div>
                    </div>
                  </div>
                )}
                {destination.price && (
                  <div className="flex items-start gap-3">
                    <span className="text-maroon text-base flex-shrink-0 mt-0.5">💰</span>
                    <div>
                      <div className="text-gray-700 text-xs">{language === 'id' ? 'Harga Tiket' : 'Entry Fee'}</div>
                      <div className="text-charcoal font-medium">{destination.price[language]}</div>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="text-maroon mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-700 text-xs">{language === 'id' ? 'Wilayah' : 'Region'}</div>
                    <div className="text-charcoal font-medium">{destination.region}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <Link to="/planner" className="btn-primary w-full justify-center">
              <Calendar size={15} />
              {language === 'id' ? 'Tambah ke Itinerary' : 'Add to Itinerary'}
            </Link>
            <Link to="/trips" className="btn-outline w-full justify-center">
              <Compass size={15} />
              {language === 'id' ? 'Cari Paket Trip' : 'Find Trip Package'}
            </Link>

            {/* Related destinations */}
            {related.length > 0 && (
              <div className="bg-white rounded-xl border border-cream-200 p-5">
                <h3 className="font-semibold text-charcoal mb-4 text-sm">
                  {language === 'id' ? 'Destinasi Lainnya di' : 'More in'} {destination.region.split(' ').slice(-1)}
                </h3>
                <div className="space-y-3">
                  {related.map(rel => (
                    <Link key={rel.id} to={`/destinations/${rel.id}`} className="flex items-center gap-3 group">
                      <div className="w-10 h-10 bg-cream-200 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                        {getCategoryIcon(rel.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-charcoal group-hover:text-maroon transition-colors line-clamp-1">{rel.name}</div>
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <Star size={10} className="text-gold fill-current" />
                          {formatRating(rel.rating)}
                        </div>
                      </div>
                      <ChevronRight size={13} className="text-maroon opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
