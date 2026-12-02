import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useBooking } from '../context/BookingContext';
import { formatPrice, formatDate } from '../utils/helpers';
import { Check, Clock, Hotel, Package } from 'lucide-react';

const Booking = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Riwayat Pemesanan',
    description: language === 'id' ? 'Riwayat pemesanan hotel dan paket trip di RANA WAY.' : 'Your hotel and trip booking history on RANA WAY.',
  });

  const { bookingHistory, cancelBooking } = useBooking();

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            {language === 'id' ? 'Riwayat Pemesanan' : 'Booking History'}
          </h1>
          <p className="text-cream-300">
            {language === 'id' ? 'Semua pemesanan hotel dan trip kamu' : 'All your hotel and trip bookings'}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {bookingHistory.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-xl font-bold text-charcoal mb-2">
              {language === 'id' ? 'Belum ada pemesanan' : 'No bookings yet'}
            </h2>
            <p className="text-gray-700 mb-8">
              {language === 'id' ? 'Mulai pesan hotel atau paket trip untuk melihat riwayatmu' : 'Start booking hotels or trip packages to see your history'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/hotels" className="btn-primary">
                <Hotel size={16} />
                {language === 'id' ? 'Cari Hotel' : 'Find Hotels'}
              </Link>
              <Link to="/trips" className="btn-outline">
                <Package size={16} />
                {language === 'id' ? 'Lihat Paket Trip' : 'View Trip Packages'}
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {bookingHistory.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl border border-cream-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${booking.type === 'hotel' ? 'bg-blue-100' : 'bg-maroon/10'}`}>
                      {booking.type === 'hotel' ? <Hotel size={20} className="text-blue-600" /> : <Package size={20} className="text-maroon" />}
                    </div>
                    <div>
                      <div className="font-bold text-charcoal">
                        {booking.type === 'hotel' ? booking.data?.hotel?.name : booking.data?.trip?.name?.[language]}
                      </div>
                      <div className="text-xs text-gray-600 capitalize">{booking.type}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                      <Check size={14} />
                      {t('booking', 'confirmed')}
                    </div>
                    <div className="text-xs text-gray-600 mt-0.5 font-mono">{booking.id}</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 bg-cream rounded-xl p-4 text-sm">
                  {booking.type === 'hotel' && (
                    <>
                      <div><span className="text-gray-700">{t('booking', 'checkIn')}:</span> <span className="font-medium">{booking.data?.checkIn}</span></div>
                      <div><span className="text-gray-700">{t('booking', 'checkOut')}:</span> <span className="font-medium">{booking.data?.checkOut}</span></div>
                      <div><span className="text-gray-700">{language === 'id' ? 'Kamar' : 'Room'}:</span> <span className="font-medium">{booking.data?.selectedRoom?.name?.[language]}</span></div>
                      <div><span className="text-gray-700">{t('booking', 'adults')}:</span> <span className="font-medium">{booking.data?.adults} + {booking.data?.kids} {language === 'id' ? 'anak' : 'kids'}</span></div>
                    </>
                  )}
                  {booking.type === 'trip' && (
                    <>
                      <div><span className="text-gray-700">{t('trip', 'selectDate')}:</span> <span className="font-medium">{booking.data?.tripDate}</span></div>
                      <div><span className="text-gray-700">{t('trip', 'tripType')}:</span> <span className="font-medium capitalize">{booking.data?.tripType}</span></div>
                      <div><span className="text-gray-700">{t('booking', 'adults')}:</span> <span className="font-medium">{booking.data?.adults}</span></div>
                      <div><span className="text-gray-700">{t('trip', 'transportation')}:</span> <span className="font-medium capitalize">{booking.data?.transportation}</span></div>
                    </>
                  )}
                  <div><span className="text-gray-700">{t('booking', 'totalAmount')}:</span> <span className="font-bold text-maroon">{formatPrice(booking.data?.totalPrice)}</span></div>
                  <div className="flex items-center gap-1 text-gray-600 text-xs">
                    <Clock size={11} />
                    {new Date(booking.confirmedAt).toLocaleString(language === 'id' ? 'id-ID' : 'en-US')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
