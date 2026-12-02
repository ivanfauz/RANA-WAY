import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { weatherData } from '../data/weather';
import { regions } from '../data/regions';

const PrayerTimes = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Jadwal Salat',
    description: language === 'id' ? 'Jadwal salat untuk wilayah-wilayah Sumatera Barat.' : 'Prayer times for West Sumatra regions.',
  });

  const [selectedRegionId, setSelectedRegionId] = useState('kota-padang');

  const weather = weatherData.find(w => w.regionId === selectedRegionId) || weatherData[0];
  const prayers = weather?.prayerTimes;
  const regionName = regions.find(r => r.id === selectedRegionId)?.name || '';

  const prayerList = [
    { key: 'fajr', label: t('muslim', 'fajr'), icon: '🌙', time: prayers?.fajr, description: { id: 'Salat sebelum fajar', en: 'Prayer before dawn' } },
    { key: 'sunrise', label: t('muslim', 'sunrise'), icon: '🌅', time: prayers?.sunrise, description: { id: 'Waktu terbit matahari', en: 'Time of sunrise' } },
    { key: 'dhuhr', label: t('muslim', 'dhuhr'), icon: '☀️', time: prayers?.dhuhr, description: { id: 'Salat tengah hari', en: 'Midday prayer' } },
    { key: 'asr', label: t('muslim', 'asr'), icon: '🌤️', time: prayers?.asr, description: { id: 'Salat sore hari', en: 'Afternoon prayer' } },
    { key: 'maghrib', label: t('muslim', 'maghrib'), icon: '🌇', time: prayers?.maghrib, description: { id: 'Salat setelah maghrib', en: 'Prayer after sunset' } },
    { key: 'isha', label: t('muslim', 'isha'), icon: '🌃', time: prayers?.isha, description: { id: 'Salat malam', en: 'Night prayer' } },
  ];

  const now = new Date();
  const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const getNextPrayer = () => {
    for (const p of prayerList) {
      if (p.key === 'sunrise') continue;
      if (p.time && p.time > currentTimeStr) return p.key;
    }
    return 'fajr';
  };

  const nextPrayer = getNextPrayer();

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('muslim', 'prayerTimes')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Jadwal salat untuk setiap wilayah di Sumatera Barat' : 'Prayer schedule for each region in West Sumatra'}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Region selector */}
        <div className="mb-8">
          <label htmlFor="prayer-region" className="text-sm font-semibold text-charcoal block mb-3">{t('muslim', 'selectRegion')}</label>
          <select id="prayer-region" value={selectedRegionId} onChange={e => setSelectedRegionId(e.target.value)} className="input-field py-3">
            {weatherData.map(w => (
              <option key={w.regionId} value={w.regionId}>{w.region}</option>
            ))}
          </select>
        </div>

        {/* Current time */}
        <div className="bg-maroon text-white rounded-2xl p-6 mb-6 text-center">
          <div className="text-sm text-white/70 mb-1">{language === 'id' ? 'Waktu Saat Ini' : 'Current Time'}</div>
          <div className="text-4xl font-bold font-mono">{currentTimeStr}</div>
          <div className="text-white/70 mt-1">{regionName}</div>
          {nextPrayer && (
            <div className="mt-3 bg-white/10 rounded-xl px-4 py-2 text-sm">
              {language === 'id' ? 'Salat berikutnya:' : 'Next prayer:'} <strong>{prayerList.find(p => p.key === nextPrayer)?.label}</strong>
            </div>
          )}
        </div>

        {/* Prayer times */}
        <div className="bg-white rounded-2xl border border-cream-200 overflow-hidden">
          {prayerList.map((prayer, index) => {
            const isNext = prayer.key === nextPrayer;
            const isSunrise = prayer.key === 'sunrise';
            return (
              <div key={prayer.key}
                className={`flex items-center justify-between px-6 py-4 ${index < prayerList.length - 1 ? 'border-b border-cream-100' : ''} ${isNext ? 'bg-maroon/5 border-l-4 border-l-maroon' : ''}`}>
                <div className="flex items-center gap-4">
                  <span className="text-2xl w-8 text-center">{prayer.icon}</span>
                  <div>
                    <div className={`font-semibold ${isNext ? 'text-maroon' : 'text-charcoal'}`}>{prayer.label}</div>
                    <div className="text-xs text-gray-600">{prayer.description[language]}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xl font-bold font-mono ${isNext ? 'text-maroon' : isSunrise ? 'text-orange-700' : 'text-charcoal'}`}>
                    {prayer.time}
                  </div>
                  {isNext && (
                    <div className="text-xs text-maroon font-medium">
                      {language === 'id' ? '← Berikutnya' : '← Next'}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="data-notice mt-4" role="note">
          <strong>{language === 'id' ? 'Perhatian:' : 'Note:'} </strong>
          {language === 'id'
            ? 'Jadwal salat ini adalah perkiraan. Untuk kepastian waktu ibadah, mohon verifikasi dengan jadwal resmi Kemenag atau aplikasi jadwal salat terpercaya.'
            : 'These prayer times are estimates. For worship timing certainty, please verify with the official Kemenag schedule or a trusted prayer time application.'}
        </div>
      </div>
    </div>
  );
};

export default PrayerTimes;
