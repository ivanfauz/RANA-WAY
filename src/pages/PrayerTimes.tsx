import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { regions } from '../data/regions';
import { computePrayerTimes, indonesiaTimezone, nextPrayerCountdown } from '../utils/prayerTimes';

const PrayerTimes = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Jadwal Salat',
    description: language === 'id' ? 'Jadwal salat untuk wilayah-wilayah Sumatera Barat, dihitung dari koordinat wilayah (metode hisab standar).' : 'Prayer times for West Sumatra regions, computed from regional coordinates (standard calculation method).',
  });

  const [selectedRegionId, setSelectedRegionId] = useState('kota-padang');
  const [now, setNow] = useState(new Date());

  // Tick every 30s for clock + countdown
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const region = regions.find(r => r.id === selectedRegionId) || regions[0];
  const tz = indonesiaTimezone(region.coordinates.lng);
  const prayers = computePrayerTimes(region.coordinates.lat, region.coordinates.lng, tz, now);
  const regionName = region.name;

  const prayerList = [
    { key: 'fajr', label: t('muslim', 'fajr'), time: prayers.fajr, description: { id: 'Salat sebelum fajar', en: 'Prayer before dawn' } },
    { key: 'sunrise', label: t('muslim', 'sunrise'), time: prayers.sunrise, description: { id: 'Waktu terbit matahari', en: 'Time of sunrise' } },
    { key: 'dhuhr', label: t('muslim', 'dhuhr'), time: prayers.dhuhr, description: { id: 'Salat tengah hari', en: 'Midday prayer' } },
    { key: 'asr', label: t('muslim', 'asr'), time: prayers.asr, description: { id: 'Salat sore hari', en: 'Afternoon prayer' } },
    { key: 'maghrib', label: t('muslim', 'maghrib'), time: prayers.maghrib, description: { id: 'Salat setelah maghrib', en: 'Prayer after sunset' } },
    { key: 'isha', label: t('muslim', 'isha'), time: prayers.isha, description: { id: 'Salat malam', en: 'Night prayer' } },
  ];

  const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const getNextPrayer = () => {
    for (const p of prayerList) {
      if (p.key === 'sunrise') continue;
      if (p.time && p.time > currentTimeStr) return p;
    }
    return prayerList[0]; // fajr (next day)
  };

  const nextPrayer = getNextPrayer();
  const countdown = nextPrayerCountdown(nextPrayer.time, language, now);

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
            {regions.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        {/* Current time + next prayer countdown */}
        <div className="bg-maroon text-white rounded-2xl p-6 mb-6 text-center">
          <div className="text-sm text-white/70 mb-1">{language === 'id' ? 'Waktu Saat Ini' : 'Current Time'}</div>
          <div className="text-4xl font-bold font-mono">{currentTimeStr}</div>
          <div className="text-white/70 mt-1">{regionName}</div>
          {nextPrayer && countdown && (
            <div className="mt-3 bg-white/10 rounded-xl px-4 py-2.5 text-sm" aria-live="polite">
              {language === 'id' ? 'Menuju' : 'Until'} <strong>{nextPrayer.label}</strong> — <strong className="font-mono">{countdown}</strong>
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
                  <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" aria-hidden="true" />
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
            ? 'Jadwal dihitung secara astronomis dari koordinat wilayah (metode hisab standar, ±1–2 menit). Untuk kepastian waktu ibadah, mohon verifikasi dengan jadwal resmi Kemenag.'
            : 'Times are computed astronomically from regional coordinates (standard calculation, ±1–2 min). For worship timing certainty, please verify with the official Kemenag schedule.'}
        </div>
      </div>
    </div>
  );
};

export default PrayerTimes;
