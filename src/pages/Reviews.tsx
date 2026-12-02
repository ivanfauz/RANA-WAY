import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useApp } from '../context/AppContext';
import { destinations } from '../data/destinations';
import { hotels } from '../data/hotels';
import { culinary } from '../data/culinary';
import { formatRating } from '../utils/helpers';

const Reviews = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Ulasan',
    description: language === 'id' ? 'Ulasan dan rating wisatawan untuk destinasi, hotel, dan kuliner Sumatera Barat.' : 'Traveler reviews and ratings for West Sumatra destinations, hotels, and cuisine.',
  });

  const { reviews, addReview, getAverageRating, getTotalReviewCount } = useApp();
  const [activeTab, setActiveTab] = useState<'destinations' | 'hotels' | 'culinary'>('destinations');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const getItems = () => {
    if (activeTab === 'destinations') return destinations.slice(0, 12);
    if (activeTab === 'hotels') return hotels.slice(0, 12);
    return culinary.slice(0, 12);
  };

  const getItemPath = (item: any) => {
    if (activeTab === 'destinations') return `/destinations/${item.id}`;
    if (activeTab === 'hotels') return `/hotels/${item.id}`;
    return `/culinary`;
  };

  const handleSubmitReview = () => {
    if (!selectedItem || rating === 0) return;
    addReview(selectedItem.id, { rating, text: reviewText });
    setRating(0);
    setReviewText('');
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setSelectedItem(null); }, 3000);
  };

  const tabs = [
    { key: 'destinations', label: t('search', 'destinations'), icon: '📍' },
    { key: 'hotels', label: t('search', 'hotels'), icon: '🏨' },
    { key: 'culinary', label: t('search', 'culinary'), icon: '🍛' },
  ];

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('review', 'title')}</h1>
          <p className="text-cream-300">
            {language === 'id' ? 'Bagikan pengalamanmu dan baca ulasan dari wisatawan lain' : 'Share your experience and read reviews from other travelers'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Write review panel */}
        {selectedItem && (
          <div className="bg-white border-2 border-maroon/20 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-charcoal">{t('review', 'writeReview')}: {selectedItem.name}</h2>
              <button onClick={() => setSelectedItem(null)} className="text-gray-600 hover:text-gray-600">✕</button>
            </div>
            <div className="mb-4">
              <label className="text-sm text-gray-600 block mb-2">{t('review', 'yourRating')}</label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <button key={i} onClick={() => setRating(i)}>
                    <Star size={28} className={`${rating >= i ? 'text-gold fill-current' : 'text-gray-300'} transition-colors cursor-pointer`} />
                  </button>
                ))}
              </div>
            </div>
            <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
              placeholder={t('review', 'reviewPlaceholder')} rows={3}
              className="input-field resize-none mb-4" />
            <div className="flex gap-3">
              <button onClick={handleSubmitReview} disabled={rating === 0} className="btn-primary disabled:opacity-50">
                {t('review', 'submitReview')}
              </button>
              <button onClick={() => setSelectedItem(null)} className="btn-ghost">{t('common', 'cancel')}</button>
            </div>
            {submitted && <p className="text-green-600 text-sm mt-2">✓ {t('review', 'reviewSubmitted')}</p>}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-cream-200">
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-all -mb-px ${activeTab === tab.key ? 'border-maroon text-maroon' : 'border-transparent text-gray-700 hover:text-charcoal'}`}>
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {getItems().map((item: any) => {
            const itemReviews = reviews[item.id] || [];
            const avgRating = getAverageRating(item.id, item.rating);
            const totalCount = getTotalReviewCount(item.id, item.reviewCount);

            return (
              <div key={item.id} className="card p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-cream-200 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                    {activeTab === 'destinations' ? '📍' : activeTab === 'hotels' ? '🏨' : '🍛'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={getItemPath(item)} className="font-semibold text-charcoal hover:text-maroon transition-colors text-sm line-clamp-1">
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-1 text-xs text-gray-600 mt-0.5">
                      <MapPin size={10} /><span className="line-clamp-1">{item.region}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={13} className={`${parseFloat(String(avgRating)) >= i ? 'text-gold fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="font-bold text-sm">{formatRating(avgRating)}</span>
                  <span className="text-xs text-gray-600">({totalCount} {language === 'id' ? 'ulasan' : 'reviews'})</span>
                </div>

                {itemReviews.slice(0, 1).map(review => (
                  <div key={review.id} className="bg-cream rounded-lg p-3 mb-3 text-xs">
                    <div className="flex items-center gap-1 mb-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={10} className={review.rating >= i ? 'text-gold fill-current' : 'text-gray-300'} />)}
                    </div>
                    {review.text && <p className="text-gray-600 line-clamp-2">{review.text}</p>}
                  </div>
                ))}

                <button onClick={() => setSelectedItem(item)}
                  className="w-full text-center text-xs bg-maroon/10 text-maroon py-2 rounded-lg font-medium hover:bg-maroon hover:text-white transition-all">
                  {t('review', 'writeReview')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
