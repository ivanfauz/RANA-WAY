import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Wind, Eye, Thermometer, AlertTriangle, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { weatherData, getWeatherByRegion, getWeatherConditionIcon } from '../data/weather';
import { regions } from '../data/regions';

const Weather = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Info Cuaca',
    description: language === 'id' ? 'Prakiraan cuaca wilayah wisata Sumatera Barat dan rekomendasi aktivitas alternatif saat hujan.' : 'Weather forecast for West Sumatra tourist regions with alternative activity suggestions.',
  });

  const [selectedRegionId, setSelectedRegionId] = useState('kota-bukittinggi');
  const [showAlternatives, setShowAlternatives] = useState(false);

  const weather = getWeatherByRegion(selectedRegionId);

  const conditionLabel = {
    'sunny': { id: 'Cerah', en: 'Sunny' },
    'partly-cloudy': { id: 'Berawan Sebagian', en: 'Partly Cloudy' },
    'cloudy': { id: 'Berawan', en: 'Cloudy' },
    'rainy': { id: 'Hujan', en: 'Rainy' },
    'stormy': { id: 'Badai', en: 'Stormy' },
  };

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('weather', 'title')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Pantau cuaca sebelum dan selama perjalananmu' : 'Monitor weather before and during your journey'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Region selector */}
        <div className="mb-8">
          <label className="text-sm font-semibold text-charcoal block mb-3">{t('weather', 'selectRegion')}</label>
          <div className="flex flex-wrap gap-2">
            {weatherData.map(w => (
              <button key={w.regionId} onClick={() => { setSelectedRegionId(w.regionId); setShowAlternatives(false); }}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${selectedRegionId === w.regionId ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                {getWeatherConditionIcon(w.condition)} {w.region}
              </button>
            ))}
          </div>
        </div>

        {weather && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main weather card */}
            <div className="lg:col-span-2 space-y-5">
              {/* Alert */}
              {weather.alert && (
                <div className="weather-alert">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-bold text-amber-800">{weather.alert.title[language]}</div>
                      <p className="text-amber-700 text-sm mt-1">{weather.alert.message[language]}</p>
                      {weather.alert.affectedActivities?.length > 0 && (
                        <div className="mt-2">
                          <span className="text-xs font-medium text-amber-700">{language === 'id' ? 'Aktivitas terdampak:' : 'Affected activities:'}</span>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {weather.alert.affectedActivities.map((a: string) => (
                              <span key={a} className="text-xs bg-amber-200 text-amber-800 px-2 py-0.5 rounded">{a}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      <button onClick={() => setShowAlternatives(!showAlternatives)}
                        className="mt-3 btn-secondary text-sm py-2 px-4">
                        {t('weather', 'reviewAlternative')}
                      </button>
                    </div>
                  </div>
                  {showAlternatives && weather.alert.alternatives && (
                    <div className="mt-4 pt-4 border-t border-amber-200">
                      <h4 className="font-semibold text-amber-800 mb-3">{t('weather', 'alternativeDestination')}</h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {weather.alert.alternatives.map((alt: any) => (
                          <Link key={alt.id} to={alt.type === 'culinary' ? `/culinary` : `/destinations/${alt.id}`}
                            className="flex items-center gap-2 bg-white border border-amber-300 text-amber-800 text-sm px-3 py-2.5 rounded-lg hover:bg-amber-50 transition-colors">
                            <span>{alt.type === 'culinary' ? '🍛' : '🏛️'}</span>
                            <span className="font-medium">{alt.name[language]}</span>
                            <ChevronRight size={13} className="ml-auto" />
                          </Link>
                        ))}
                      </div>
                      <Link to="/planner" className="mt-3 flex items-center gap-2 text-sm text-maroon font-medium hover:underline">
                        {t('weather', 'adjustItinerary')} <ChevronRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Current weather */}
              <div className="bg-white rounded-2xl border border-cream-200 p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">{t('weather', 'currentWeather')}</div>
                    <div className="text-6xl font-bold text-charcoal">{weather.temperature}°C</div>
                    <div className="text-lg text-gray-600 mt-1">{weather.conditionLabel[language]}</div>
                    <div className="text-sm text-gray-700 mt-0.5">{language === 'id' ? 'Terasa' : 'Feels like'} {weather.feelsLike}°C</div>
                    <div className="font-semibold text-charcoal mt-2">{weather.region}</div>
                  </div>
                  <div className="text-8xl">{getWeatherConditionIcon(weather.condition)}</div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-cream-100">
                  {[
                    { icon: <Droplets size={18} className="text-blue-500" />, label: t('weather', 'humidity'), value: `${weather.humidity}%` },
                    { icon: <Wind size={18} className="text-teal-500" />, label: t('weather', 'wind'), value: `${weather.windSpeed} km/h ${weather.windDirection}` },
                    { icon: <span className="text-orange-700">🌧️</span>, label: t('weather', 'rainProbability'), value: `${weather.rainProbability}%` },
                    { icon: <Eye size={18} className="text-gray-700" />, label: t('weather', 'visibility'), value: `${weather.visibility} km` },
                  ].map(item => (
                    <div key={item.label} className="text-center">
                      <div className="flex justify-center mb-1">{item.icon}</div>
                      <div className="text-lg font-bold text-charcoal">{item.value}</div>
                      <div className="text-xs text-gray-700">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5-day forecast */}
              <div className="bg-white rounded-2xl border border-cream-200 p-6">
                <h3 className="font-bold text-charcoal mb-4">{t('weather', 'forecast')}</h3>
                <div className="grid grid-cols-5 gap-3">
                  {weather.forecast.map((day: any, i: number) => (
                    <div key={i} className={`text-center p-3 rounded-xl ${day.rainProbability >= 70 ? 'bg-blue-50 border border-blue-200' : 'bg-cream'}`}>
                      <div className="text-xs font-medium text-gray-700 mb-2">{day.day[language]}</div>
                      <div className="text-2xl mb-2">{getWeatherConditionIcon(day.condition)}</div>
                      <div className="text-sm font-bold text-charcoal">{day.high}°</div>
                      <div className="text-xs text-gray-600">{day.low}°</div>
                      <div className={`text-xs font-medium mt-1 ${day.rainProbability >= 70 ? 'text-blue-600' : 'text-gray-600'}`}>
                        {day.rainProbability}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Prayer times + all regions */}
            <div className="space-y-5">
              {/* Prayer times */}
              {weather.prayerTimes && (
                <div className="bg-white rounded-2xl border border-cream-200 p-6">
                  <h3 className="font-bold text-charcoal mb-4 flex items-center gap-2">
                    🕌 {t('muslim', 'prayerTimes')}
                  </h3>
                  <div className="space-y-3">
                    {[
                      { key: 'fajr', label: t('muslim', 'fajr'), icon: '🌙' },
                      { key: 'sunrise', label: t('muslim', 'sunrise'), icon: '🌅' },
                      { key: 'dhuhr', label: t('muslim', 'dhuhr'), icon: '☀️' },
                      { key: 'asr', label: t('muslim', 'asr'), icon: '🌤️' },
                      { key: 'maghrib', label: t('muslim', 'maghrib'), icon: '🌇' },
                      { key: 'isha', label: t('muslim', 'isha'), icon: '🌃' },
                    ].map(prayer => (
                      <div key={prayer.key} className="flex items-center justify-between py-2 border-b border-cream-100 last:border-0">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{prayer.icon}</span>
                          <span className="text-sm font-medium text-charcoal">{prayer.label}</span>
                        </div>
                        <span className="text-sm font-bold text-maroon">{weather.prayerTimes[prayer.key as keyof typeof weather.prayerTimes]}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/prayer-times" className="mt-4 flex items-center gap-1 text-sm text-maroon font-medium hover:underline">
                    {language === 'id' ? 'Lihat Jadwal Lengkap' : 'View Full Schedule'} <ChevronRight size={13} />
                  </Link>
                </div>
              )}

              {/* All regions quick view */}
              <div className="bg-white rounded-2xl border border-cream-200 p-6">
                <h3 className="font-bold text-charcoal mb-4">{language === 'id' ? 'Cuaca Semua Wilayah' : 'All Regions Weather'}</h3>
                <div className="space-y-2">
                  {weatherData.slice(0, 8).map(w => (
                    <button key={w.regionId} onClick={() => { setSelectedRegionId(w.regionId); setShowAlternatives(false); }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg text-sm transition-all ${selectedRegionId === w.regionId ? 'bg-maroon/10 border border-maroon/30' : 'hover:bg-cream'}`}>
                      <span className="font-medium text-charcoal text-left line-clamp-1">{w.region}</span>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        {w.alert && <AlertTriangle size={13} className="text-amber-500" />}
                        <span>{getWeatherConditionIcon(w.condition)}</span>
                        <span className="font-bold text-charcoal">{w.temperature}°</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
