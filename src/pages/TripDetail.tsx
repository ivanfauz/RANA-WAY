import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, Users, ArrowLeft, ChevronRight, Check, AlertTriangle, Car, Bus, Navigation } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useBooking } from '../context/BookingContext';
import { getTripById } from '../data/trips';
import { getHotelById } from '../data/hotels';
import { getWeatherByRegion } from '../data/weather';
import { formatPrice, formatRating, getTodayString, getDateFromNow, getWeatherIcon, isHighRainProbability } from '../utils/helpers';

const TripDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  useSEO({
    title: 'Trip Detail',
    description: language === 'id' ? 'Detail lengkap di RANA WAY � Sumatera Barat.' : 'Full details on RANA WAY � West Sumatra.',
  });
  const { bookingState, startTripBooking, updateBooking, confirmBooking, cancelBooking, goToReview, goBackToSelecting } = useBooking();
  const navigate = useNavigate();

  const trip = getTripById(id);
  const [tripType, setTripType] = useState('standard');
  const [tripDate, setTripDate] = useState(getDateFromNow(7));
  const [departureTime, setDepartureTime] = useState('08:00');
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [transportation, setTransportation] = useState('private');
  const [accommodation, setAccommodation] = useState('included');
  const [showWeatherAlert, setShowWeatherAlert] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [formError, setFormError] = useState('');

  if (!trip) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">✈️</div>
          <h2 className="text-xl font-bold mb-2">{language === 'id' ? 'Paket trip tidak ditemukan' : 'Trip package not found'}</h2>
          <Link to="/trips" className="btn-primary mt-4">{language === 'id' ? 'Kembali' : 'Go Back'}</Link>
        </div>
      </div>
    );
  }

  const weather = getWeatherByRegion(trip.regionId || '');
  const hasWeatherAlert = trip.weatherScenario?.hasAlert || isHighRainProbability(weather?.rainProbability || 0);
  const includedHotel = trip.includedHotel ? getHotelById(trip.includedHotel) : null;

  const totalPeople = adults + kids;
  const basePrice = trip.price[tripType] || trip.price.standard;
  const totalPrice = tripType === 'family' ? basePrice : basePrice * totalPeople;

  const isConfirmed = bookingState.status === 'confirmed' && bookingState.type === 'trip';
  const isReviewing = bookingState.status === 'reviewing' && bookingState.type === 'trip';

  const handleBook = () => {
    setFormError('');
    if (!tripDate) { setFormError(t('errors', 'invalidDate')); return; }
    startTripBooking(trip);
    goToReview();
    updateBooking({ tripType, tripDate, departureTime, adults, kids, transportation, accommodation, totalPrice, totalPeople });
  };

  const handleConfirm = () => { confirmBooking(); };

  if (isConfirmed) {
    const data = bookingState.data;
    return (
      <div className="pt-16 min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-charcoal mb-2">{t('booking', 'bookingConfirmed')}</h2>
          <p className="text-gray-700 mb-6">{language === 'id' ? 'Paket trip kamu berhasil dikonfirmasi!' : 'Your trip package has been confirmed!'}</p>
          <div className="bg-cream rounded-xl p-5 text-left space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{t('booking', 'bookingId')}</span>
              <span className="font-bold text-maroon">{data?.bookingId}</span>
            </div>
            <div className="divider" />
            {[
              { label: language === 'id' ? 'Paket Trip' : 'Trip Package', value: trip.name[language] },
              { label: t('trip', 'tripType'), value: data?.tripType },
              { label: t('trip', 'selectDate'), value: data?.tripDate },
              { label: t('trip', 'departureTime'), value: data?.departureTime },
              { label: t('booking', 'adults'), value: data?.adults },
              data?.kids > 0 && { label: t('booking', 'kids'), value: data?.kids },
              { label: t('trip', 'transportation'), value: data?.transportation },
              { label: t('trip', 'tourGuide'), value: t('trip', 'guideIncluded') },
            ].filter(Boolean).map((item: any) => (
              <div key={item.label} className="flex justify-between text-sm">
                <span className="text-gray-700">{item.label}</span>
                <span className="font-medium capitalize">{item.value}</span>
              </div>
            ))}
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
            <button onClick={() => { cancelBooking(); navigate('/trips'); }} className="btn-outline flex-1 py-2.5 text-sm justify-center">
              {language === 'id' ? 'Kembali ke Trip' : 'Back to Trips'}
            </button>
            <Link to="/weather" className="btn-primary flex-1 py-2.5 text-sm justify-center">
              {language === 'id' ? 'Pantau Cuaca' : 'Monitor Weather'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isReviewing) {
    const data = bookingState.data;
    return (
      <div className="pt-16 min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-bold mb-6">{t('booking', 'bookingSummary')}</h2>
          <div className="bg-cream rounded-xl p-5 space-y-3 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center text-2xl">✈️</div>
              <div>
                <div className="font-bold">{trip.name[language]}</div>
                <div className="text-xs text-gray-700">{trip.region}</div>
              </div>
            </div>
            {[
              { label: t('trip', 'tripType'), value: data?.tripType },
              { label: t('trip', 'selectDate'), value: data?.tripDate },
              { label: t('trip', 'departureTime'), value: data?.departureTime },
              { label: t('booking', 'adults'), value: data?.adults },
              data?.kids > 0 && { label: t('booking', 'kids'), value: data?.kids },
              { label: t('trip', 'transportation'), value: data?.transportation },
              { label: t('trip', 'tourGuide'), value: '✓ ' + t('trip', 'guideIncluded') },
              { label: t('trip', 'driverNote'), value: language === 'id' ? 'Driver disediakan' : 'Driver provided' },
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
            <button onClick={goBackToSelecting} className="btn-outline flex-1 py-3 justify-center">{t('common', 'back')}</button>
            <button onClick={handleConfirm} className="btn-primary flex-1 py-3 justify-center">{t('booking', 'confirmBooking')}</button>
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
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-maroon"><ArrowLeft size={14} /> {t('common', 'back')}</button>
          <ChevronRight size={12} /><Link to="/trips" className="hover:text-maroon">{t('nav', 'trips')}</Link>
          <ChevronRight size={12} /><span className="text-charcoal font-medium line-clamp-1">{trip.name[language]}</span>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-charcoal to-maroon/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="badge bg-maroon/80 text-white capitalize">{tripType}</span>
            {trip.guideIncluded && <span className="badge bg-gold/30 text-gold">{language === 'id' ? '🧭 Guide Termasuk' : '🧭 Guide Included'}</span>}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{trip.name[language]}</h1>
          <div className="flex flex-wrap gap-4 text-white/70 text-sm">
            <span className="flex items-center gap-1.5"><MapPin size={13} />{trip.region}</span>
            <span className="flex items-center gap-1.5"><Clock size={13} />{trip.duration} {t('trip', 'days')} / {trip.nights} {t('trip', 'nights')}</span>
            <span className="flex items-center gap-1.5"><Star size={13} className="text-gold fill-current" />{formatRating(trip.rating)} ({trip.reviewCount})</span>
          </div>
        </div>
      </div>

      {/* Weather Alert Banner */}
      {hasWeatherAlert && (
        <div className="bg-amber-50 border-b-2 border-amber-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-amber-800">{t('weather', 'weatherAlert')}</div>
                <p className="text-amber-700 text-sm mt-0.5">
                  {language === 'id'
                    ? `Kemungkinan hujan ${weather?.rainProbability || 85}% di ${trip.region}. Aktivitas outdoor mungkin terdampak.`
                    : `${weather?.rainProbability || 85}% rain probability in ${trip.region}. Outdoor activities may be affected.`}
                </p>
              </div>
              <button onClick={() => setShowAlternatives(!showAlternatives)}
                className="btn-secondary text-sm py-2 px-4 flex-shrink-0">
                {t('weather', 'reviewAlternative')}
              </button>
            </div>

            {showAlternatives && trip.weatherScenario?.alternatives && (
              <div className="mt-4 pt-4 border-t border-amber-200">
                <h4 className="font-semibold text-amber-800 mb-3">{t('weather', 'alternativeDestination')}</h4>
                <div className="flex flex-wrap gap-2">
                  {trip.weatherScenario.alternatives.map((alt: any) => (
                    <Link key={alt.id} to={alt.type === 'culinary' ? `/culinary/${alt.id}` : `/destinations/${alt.id}`}
                      className="bg-white border border-amber-300 text-amber-800 text-sm px-3 py-1.5 rounded-lg hover:bg-amber-100 transition-colors">
                      {alt.type === 'culinary' ? '🍛' : '🏛️'} {alt.name[language]}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <p className="text-gray-600 leading-relaxed text-lg">{trip.description[language]}</p>

            {/* Includes */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: '🧭', label: language === 'id' ? 'Tour Guide Profesional' : 'Professional Tour Guide', note: t('trip', 'guideNote') },
                { icon: '🚗', label: language === 'id' ? 'Transportasi' : 'Transportation', note: language === 'id' ? 'Sesuai pilihan' : 'As selected' },
                { icon: '🏨', label: language === 'id' ? 'Akomodasi' : 'Accommodation', note: trip.includedHotel ? t('trip', 'includedHotel') : t('trip', 'recommendedHotel') },
                { icon: '📋', label: language === 'id' ? 'Itinerary' : 'Itinerary', note: language === 'id' ? 'Terstruktur' : 'Structured' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3 bg-cream rounded-xl p-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="font-semibold text-charcoal text-sm">{item.label}</div>
                    <div className="text-xs text-gray-700 mt-0.5">{item.note}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Guide vs Driver note */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm">
              <div className="font-semibold text-blue-800 mb-1">ℹ️ {language === 'id' ? 'Catatan Penting' : 'Important Note'}</div>
              <p className="text-blue-700">{t('trip', 'driverNote')}</p>
            </div>

            {/* Hotel info */}
            {includedHotel && (
              <div>
                <h2 className="text-xl font-bold text-charcoal mb-4 section-heading">{t('trip', 'includedHotel')}</h2>
                <Link to={`/hotels/${includedHotel.id}`}
                  className="flex items-center gap-4 bg-cream rounded-xl p-5 border border-cream-200 hover:border-maroon/30 transition-all group">
                  <div className="w-16 h-16 bg-cream-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">🏨</div>
                  <div className="flex-1">
                    <div className="font-bold text-charcoal group-hover:text-maroon transition-colors">{includedHotel.name}</div>
                    <div className="text-xs text-gray-700 flex items-center gap-1 mt-0.5"><MapPin size={11} />{includedHotel.region}</div>
                    <div className="flex gap-1.5 mt-2">
                      {includedHotel.muslimFriendly && <span className="badge bg-green-100 text-green-700 text-xs">🕌 Halal</span>}
                      {includedHotel.familyFriendly && <span className="badge bg-blue-100 text-blue-700 text-xs">👨‍👩‍👧</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1"><Star size={13} className="text-gold fill-current" /><span className="font-semibold">{formatRating(includedHotel.rating)}</span></div>
                    <span className="badge bg-gold-100 text-gold-800 text-xs mt-1">{t('trip', 'includedHotel')}</span>
                  </div>
                </Link>
              </div>
            )}

            {/* Itinerary */}
            <div>
              <h2 className="text-xl font-bold text-charcoal mb-6 section-heading">{t('trip', 'itinerary')}</h2>
              <div className="space-y-6">
                {trip.itinerary.map((day: any) => (
                  <div key={day.day} className="border border-cream-200 rounded-xl overflow-hidden">
                    <div className="bg-maroon text-white px-5 py-3 flex items-center gap-3">
                      <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">{day.day}</span>
                      <span className="font-semibold">{t('planner', 'day')} {day.day}: {day.title[language]}</span>
                    </div>
                    <div className="divide-y divide-cream-100">
                      {day.activities.map((activity: any, i: number) => (
                        <div key={i} className="flex items-start gap-4 px-5 py-4">
                          <div className="text-xs font-mono text-maroon font-bold w-12 flex-shrink-0 mt-0.5">{activity.time}</div>
                          <div className="flex-1">
                            <div className="font-medium text-charcoal text-sm">{activity.name[language]}</div>
                            <div className="text-xs text-gray-700 mt-0.5">{activity.description[language]}</div>
                            {activity.duration && <div className="text-xs text-gray-600 mt-1">⏱ {activity.duration}</div>}
                          </div>
                          <span className={`badge text-xs flex-shrink-0 ${
                            activity.type === 'culinary' ? 'bg-orange-100 text-orange-800' :
                            activity.type === 'nature' ? 'bg-green-100 text-green-700' :
                            activity.type === 'culture' ? 'bg-amber-100 text-amber-700' :
                            activity.type === 'adventure' ? 'bg-red-100 text-red-700' :
                            'bg-cream text-gray-600'
                          }`}>{activity.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div>
            <div className="bg-white rounded-xl border-2 border-cream-200 p-6 sticky top-20">
              <h3 className="font-bold text-lg text-charcoal mb-5">{t('trip', 'bookTrip')}</h3>
              <div className="space-y-4">
                {/* Trip Type */}
                <div>
                  <label className="text-xs text-gray-700 block mb-2">{t('trip', 'tripType')}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'standard', label: t('trip', 'standard'), price: trip.price.standard },
                      { value: 'family', label: t('trip', 'family'), price: trip.price.family },
                      { value: 'group', label: t('trip', 'group'), price: trip.price.group },
                    ].map(opt => (
                      <button key={opt.value} onClick={() => setTripType(opt.value)}
                        className={`py-2 px-2 rounded border text-xs font-medium transition-all text-center ${tripType === opt.value ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                        <div>{opt.label}</div>
                        <div className={`text-xs mt-0.5 ${tripType === opt.value ? 'text-white/80' : 'text-maroon'}`}>{formatPrice(opt.price)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('trip', 'selectDate')}</label>
                    <input type="date" value={tripDate} min={getTodayString()} onChange={e => setTripDate(e.target.value)} className="input-field py-2 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('trip', 'departureTime')}</label>
                    <input type="time" value={departureTime} onChange={e => setDepartureTime(e.target.value)} className="input-field py-2 text-sm" />
                  </div>
                </div>

                {/* Travelers */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'adults')}</label>
                    <select value={adults} onChange={e => setAdults(Number(e.target.value))} className="input-field py-2 text-sm">
                      {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-700 block mb-1">{t('booking', 'kids')}</label>
                    <select value={kids} onChange={e => setKids(Number(e.target.value))} className="input-field py-2 text-sm">
                      {[0,1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>

                {/* Transportation */}
                <div>
                  <label className="text-xs text-gray-700 block mb-2">{t('trip', 'transportation')}</label>
                  <div className="space-y-2">
                    {[
                      { value: 'private', label: t('trip', 'privateCarMPV'), icon: <Car size={14} /> },
                      { value: 'van', label: t('trip', 'van'), icon: <Bus size={14} /> },
                      { value: 'meetAt', label: t('trip', 'meetAtDestination'), icon: <Navigation size={14} /> },
                    ].map(opt => (
                      <label key={opt.value} className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all text-sm ${transportation === opt.value ? 'border-maroon bg-maroon/5' : 'border-cream-200 hover:border-maroon/50'}`}>
                        <input type="radio" name="transport" value={opt.value} checked={transportation === opt.value} onChange={() => setTransportation(opt.value)} className="text-maroon" />
                        <span className="text-maroon">{opt.icon}</span>
                        <span className="text-charcoal flex-1 text-xs">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Guide note */}
                <div className="bg-gold/10 border border-gold/30 rounded-lg p-3 text-xs text-charcoal">
                  🧭 <strong>{t('trip', 'guideIncluded')}</strong> — {t('trip', 'guideNote')}
                </div>

                {/* Price summary */}
                <div className="bg-cream rounded-lg p-3 text-sm">
                  <div className="flex justify-between text-gray-700 mb-1">
                    <span>{formatPrice(basePrice)} × {tripType === 'family' ? '1 paket' : `${totalPeople} orang`}</span>
                  </div>
                  <div className="flex justify-between font-bold text-charcoal">
                    <span>{t('booking', 'totalAmount')}</span>
                    <span className="text-maroon">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                {formError && <p className="text-red-500 text-xs">{formError}</p>}

                <button onClick={handleBook} className="btn-primary w-full justify-center py-3.5">
                  {t('trip', 'bookTrip')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;
