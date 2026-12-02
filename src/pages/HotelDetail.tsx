 import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Star, ArrowLeft, ChevronRight, Check, Calendar, Users, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useBooking } from '../context/BookingContext';
import { useApp } from '../context/AppContext';
import { getHotelById, hotels } from '../data/hotels';
import { formatPrice, formatRating, calculateNights, calculateTotalHotelPrice, getTodayString, getDateFromNow, getMinCheckoutDate } from '../utils/helpers';

const HotelDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const { bookingState, startHotelBooking, updateBooking, confirmBooking, cancelBooking, goToReview, goBackToSelecting } = useBooking();
  const { addReview, getReviewsForItem, getAverageRating, getTotalReviewCount } = useApp();
  const navigate = useNavigate();

  const hotel = getHotelById(id);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [checkIn, setCheckIn] = useState(getDateFromNow(1));
  const [checkOut, setCheckOut] = useState(getDateFromNow(2));
  const [checkInTime, setCheckInTime] = useState('14:00');
  const [checkOutTime, setCheckOutTime] = useState('12:00');
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [formError, setFormError] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useSEO({
    title: hotel?.name ?? 'Hotel Detail',
    description:
      language === 'id'
        ? (hotel ? `${hotel.name}, ${hotel.region} � ${hotel.description.id}` : 'Detail hotel di Sumatera Barat di RANA WAY.')
        : (hotel ? `${hotel.name}, ${hotel.region} � ${hotel.description.en}` : 'West Sumatra hotel details on RANA WAY.'),
  });

  // JSON-LD structured data (Hotel) for rich results
  const jsonLd = hotel ? {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: hotel.name,
    description: hotel.description[language],
    image: hotel.image,
    address: {
      '@type': 'PostalAddress',
      addressRegion: hotel.region,
      addressCountry: 'ID',
    },
    ...(hotel.stars ? { starRating: { '@type': 'Rating', ratingValue: hotel.stars } } : {}),
    ...(hotel.rating ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: hotel.rating,
        reviewCount: hotel.reviewCount ?? 1,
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

  if (!hotel) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🝨</div>
          <h2 className="text-xl font-bold mb-2">{language === 'id' ? 'Hotel tidak ditemukan' : 'Hotel not found'}</h2>
          <Link to="/hotels" className="btn-primary mt-4">{language === 'id' ? 'Kembali ke Hotel' : 'Back to Hotels'}</Link>
        </div>
      </div>
    );
  }

  const userReviews = getReviewsForItem(hotel.id);
  const avgRating = getAverageRating(hotel.id, hotel.rating);
  const totalReviews = getTotalReviewCount(hotel.id, hotel.reviewCount);
  const selectedRoom = hotel.rooms.find(r => r.id === selectedRoomId);
  const nights = calculateNights(checkIn, checkOut);
  const totalPrice = selectedRoom ? calculateTotalHotelPrice(selectedRoom.price, nights, rooms) : 0;

  const isBooking = bookingState.status !== 'idle' && bookingState.type === 'hotel';
  const isConfirmed = bookingState.status === 'confirmed' && bookingState.type === 'hotel';
  const isReviewing = bookingState.status === 'reviewing' && bookingState.type === 'hotel';

  const handleStartBooking = () => {
    setFormError('');
    if (!selectedRoomId) { setFormError(language === 'id' ? 'Pilih tipe kamar terlebih dahulu' : 'Please select a room type first'); return; }
    if (!checkIn || !checkOut) { setFormError(t('errors', 'invalidDate')); return; }
    if (nights < 1) { setFormError(t('errors', 'minOneNight')); return; }
    startHotelBooking(hotel);
    goToReview();
    updateBooking({ selectedRoom, checkIn, checkOut, checkInTime, checkOutTime, adults, kids, rooms, nights, totalPrice });
  };

  const handleConfirm = () => { confirmBooking(); };

  const handleSubmitReview = () => {
    if (reviewRating === 0) return;
    addReview(hotel.id, { rating: reviewRating, text: reviewText });
    setReviewRating(0); setReviewText(''); setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  // Confirmed view
  if (isConfirmed) {
    const data = bookingState.data;
    return (
      <div className="pt-16 min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-charcoal mb-2">{t('booking', 'bookingConfirmed')}</h2>
          <p className="text-gray-700 mb-6">{language === 'id' ? 'Pemesanan hotel kamu berhasil dikonfirmasi!' : 'Your hotel booking has been confirmed!'}</p>
          <div className="bg-cream rounded-xl p-5 text-left space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'bookingId')}</span>
              <span className="font-bold text-maroon">{data?.bookingId}</span>
            </div>
            <div className="divider" />
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{language === 'id' ? 'Hotel' : 'Hotel'}</span>
              <span className="font-medium">{hotel.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{language === 'id' ? 'Kamar' : 'Room'}</span>
              <span className="font-medium">{data?.selectedRoom?.name?.[language]}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'checkIn')}</span>
              <span className="font-medium">{data?.checkIn} {data?.checkInTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'checkOut')}</span>
              <span className="font-medium">{data?.checkOut} {data?.checkOutTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'adults')}</span>
              <span className="font-medium">{data?.adults}</span>
            </div>
            {data?.kids > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">{t('booking', 'kids')}</span>
                <span className="font-medium">{data?.kids}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'rooms')}</span>
              <span className="font-medium">{data?.rooms}</span>
            </div>
            <div className="divider" />
            <div className="flex justify-between font-bold">
              <span>{t('booking', 'totalAmount')}</span>
              <span className="text-maroon">{formatPrice(data?.totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'status')}</span>
              <span className="text-green-600 font-bold flex items-center gap-1"><Check size={13} /> {t('booking', 'confirmed')}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => { cancelBooking(); navigate('/hotels'); }} className="btn-outline flex-1 justify-center text-sm py-2.5">
              {language === 'id' ? 'Kembali ke Hotel' : 'Back to Hotels'}
            </button>
            <Link to="/planner" className="btn-primary flex-1 justify-center text-sm py-2.5">
              {language === 'id' ? 'Rencanakan Trip' : 'Plan Trip'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Reviewing view
  if (isReviewing) {
    const data = bookingState.data;
    return (
      <div className="pt-16 min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-bold text-charcoal mb-6">{t('booking', 'bookingSummary')}</h2>
          <div className="bg-cream rounded-xl p-5 space-y-3 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center text-2xl">🝨</div>
              <div>
                <div className="font-bold">{hotel.name}</div>
                <div className="text-xs text-gray-700 flex items-center gap-1"><MapPin size={10} />{hotel.region}</div>
              </div>
            </div>
            {[
              { label: language === 'id' ? 'Kamar' : 'Room', value: data?.selectedRoom?.name?.[language] },
              { label: t('booking', 'checkIn'), value: `${data?.checkIn} • ${data?.checkInTime}` },
              { label: t('booking', 'checkOut'), value: `${data?.checkOut} • ${data?.checkOutTime}` },
              { label: t('booking', 'adults'), value: data?.adults },
              data?.kids > 0 && { label: t('booking', 'kids'), value: data?.kids },
              { label: t('booking', 'rooms'), value: data?.rooms },
              { label: t('booking', 'totalNights'), value: `${data?.nights} ${t('booking', 'nights')}` },
            ].filter(Boolean).map((item: any) => (
              <div key={item.label} className="flex justify-between text-sm">
                <span className="text-gray-700">{item.label}</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
            <div className="divider" />
            <div className="flex justify-between font-bold text-lg">
              <span>{t('booking', 'totalAmount')}</span>
              <span className="text-maroon">{formatPrice(data?.totalPrice)}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={goBackToSelecting} className="btn-outline flex-1 justify-center py-3">
              {t('common', 'back')}
            </button>
            <button onClick={handleConfirm} className="btn-primary flex-1 justify-center py-3">
              {t('booking', 'confirmBooking')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Back */}
      <div className="bg-cream border-b border-cream-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm text-gray-700">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-maroon">
            <ArrowLeft size={14} /> {t('common', 'back')}
          </button>
          <ChevronRight size={12} />
          <Link to="/hotels" className="hover:text-maroon">{t('nav', 'hotels')}</Link>
          <ChevronRight size={12} />
          <span className="text-charcoal font-medium">{hotel.name}</span>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-charcoal to-maroon/80 py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {hotel.muslimFriendly && <span className="badge bg-green-500/20 text-green-300 text-xs">🕌 Muslim-Friendly</span>}
                {hotel.familyFriendly && <span className="badge bg-blue-500/20 text-blue-300 text-xs">👨”👩”👧 Family-Friendly</span>}
                <span className="badge bg-gold/20 text-gold text-xs">{hotel.stars}★ {language === 'id' ? 'Bintang' : 'Stars'}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{hotel.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-1.5"><MapPin size={13} />{hotel.address}</span>
                <span className="flex items-center gap-1.5">
                  <Star size={13} className="text-gold fill-current" />
                  <span className="text-white font-semibold">{formatRating(avgRating)}</span>
                  ({totalReviews} {language === 'id' ? 'ulasan' : 'reviews'})
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/60 text-sm">{t('common', 'from')}</div>
              <div className="text-3xl font-bold text-gold">{formatPrice(hotel.priceRange.min)}</div>
              <div className="text-white/60 text-sm">{t('common', 'perNight')}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image */}
            <div className="aspect-video rounded-xl overflow-hidden bg-cream-200">
              {hotel.image ? (
                <img src={hotel.image} alt={hotel.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300">
                  <div className="text-center">
                    <div className="text-6xl mb-3">🝨</div>
                    <div className="text-charcoal font-medium">{hotel.name}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-3 section-heading">
                {language === 'id' ? 'Tentang Hotel' : 'About This Hotel'}
              </h2>
              <p className="text-gray-600 leading-relaxed">{hotel.description[language]}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-4 section-heading">
                {language === 'id' ? 'Fasilitas' : 'Facilities'}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {hotel.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 text-sm text-charcoal">
                    <Check size={14} className="text-green-500 flex-shrink-0" /> {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Room Selection */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-4 section-heading">{t('booking', 'selectRoom')}</h2>
              <div className="space-y-3">
                {hotel.rooms.map(room => (
                  <div key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`border-2 rounded-xl p-5 cursor-pointer transition-all ${selectedRoomId === room.id ? 'border-maroon bg-maroon/5' : 'border-cream-200 hover:border-maroon/50'}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selectedRoomId === room.id ? 'border-maroon bg-maroon' : 'border-gray-300'}`}>
                            {selectedRoomId === room.id && <div className="w-2 h-2 bg-white rounded-full" />}
                          </div>
                          <h3 className="font-semibold text-charcoal">{room.name[language]}</h3>
                        </div>
                        <p className="text-sm text-gray-700 ml-6">{room.description[language]}</p>
                        <div className="flex items-center gap-1.5 text-xs text-gray-600 mt-2 ml-6">
                          <Users size={12} />
                          <span>{language === 'id' ? `Kapasitas: ${room.capacity} orang` : `Capacity: ${room.capacity} persons`}</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <div className="font-bold text-maroon">{formatPrice(room.price)}</div>
                        <div className="text-xs text-gray-600">{t('common', 'perNight')}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-6 section-heading">{t('review', 'title')}</h2>
              <div className="bg-white border border-cream-200 rounded-xl p-6 mb-6">
                <h3 className="font-semibold mb-4">{t('review', 'writeReview')}</h3>
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(i => (
                    <button key={i} type="button" onClick={() => setReviewRating(i)}>
                      <Star size={24} className={`${reviewRating >= i ? 'text-gold fill-current' : 'text-gray-300'} transition-colors`} />
                    </button>
                  ))}
                </div>
                <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                  placeholder={t('review', 'reviewPlaceholder')} rows={3} className="input-field resize-none mb-3" />
                <button onClick={handleSubmitReview} className="btn-primary text-sm">{t('review', 'submitReview')}</button>
                {reviewSubmitted && <p className="text-green-600 text-sm mt-2">✓ {t('review', 'reviewSubmitted')}</p>}
              </div>
              {userReviews.length > 0 && (
                <div className="space-y-4">
                  {userReviews.map(r => (
                    <div key={r.id} className="bg-cream rounded-xl p-5 border border-cream-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{r.author}</span>
                        <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={13} className={r.rating >= i ? 'text-gold fill-current' : 'text-gray-300'} />)}</div>
                      </div>
                      {r.text && <p className="text-sm text-gray-600">{r.text}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl border-2 border-cream-200 p-6 sticky top-20">
              <h3 className="font-bold text-charcoal text-lg mb-5">{t('booking', 'bookNow')}</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'checkIn')}</label>
                    <input type="date" value={checkIn} min={getTodayString()} onChange={e => setCheckIn(e.target.value)}
                      className="input-field py-2 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'checkOut')}</label>
                    <input type="date" value={checkOut} min={getMinCheckoutDate(checkIn)} onChange={e => setCheckOut(e.target.value)}
                      className="input-field py-2 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'checkInTime')}</label>
                    <input type="time" value={checkInTime} onChange={e => setCheckInTime(e.target.value)}
                      className="input-field py-2 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'checkOutTime')}</label>
                    <input type="time" value={checkOutTime} onChange={e => setCheckOutTime(e.target.value)}
                      className="input-field py-2 text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'adults')}</label>
                    <select value={adults} onChange={e => setAdults(Number(e.target.value))} className="input-field py-2 text-sm">
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'kids')}</label>
                    <select value={kids} onChange={e => setKids(Number(e.target.value))} className="input-field py-2 text-sm">
                      {[0,1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'rooms')}</label>
                    <select value={rooms} onChange={e => setRooms(Number(e.target.value))} className="input-field py-2 text-sm">
                      {[1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>

                {formError && <p className="text-red-500 text-xs">{formError}</p>}

                {selectedRoom && nights > 0 && (
                  <div className="bg-cream rounded-lg p-3 space-y-1.5 text-sm">
                    <div className="flex justify-between text-gray-700">
                      <span>{formatPrice(selectedRoom.price)} × {nights} {t('booking', 'nights')} × {rooms} {language === 'id' ? 'kamar' : 'rooms'}</span>
                    </div>
                    <div className="flex justify-between font-bold text-charcoal">
                      <span>{t('booking', 'totalAmount')}</span>
                      <span className="text-maroon">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>
                )}

                <button onClick={handleStartBooking} className="btn-primary w-full justify-center py-3.5">
                  {t('booking', 'bookNow')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetail;
