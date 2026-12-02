import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, Trash2, Plus, Save, ChevronRight, Loader } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { useApp } from '../context/AppContext';
import { regions } from '../data/regions';
import { destinations } from '../data/destinations';
import { culinary } from '../data/culinary';
import { hotels } from '../data/hotels';
import { categoryMap } from '../data/recommendations';
import { getTodayString, getCategoryIcon, formatPrice } from '../utils/helpers';

const TripPlanner = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Trip Planner',
    description: language === 'id' ? 'Rencanakan perjalanan ke Sumatera Barat: pilih wilayah, durasi, budget, dan minat ó kami buatkan itinerary.' : 'Plan your West Sumatra trip: pick region, duration, budget, and interests ó we generate the itinerary.',
  });

  const { plannerData, updatePlannerData } = useApp();
  const [generating, setGenerating] = useState(false);
  const [itinerary, setItinerary] = useState<any[] | null>(null);
  const [saved, setSaved] = useState(false);
  const [step, setStep] = useState(1);

  const generateItinerary = async () => {
    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const selectedRegion = regions.find(r => r.id === plannerData.destinationRegionId) || regions[0];
    const regionDests = destinations.filter(d =>
      d.regionId === selectedRegion.id &&
      (plannerData.interests.length === 0 || plannerData.interests.includes(d.category))
    ).sort((a, b) => b.rating - a.rating);

    const regionCulinary = culinary.filter(c => c.regionId === selectedRegion.id).slice(0, plannerData.days);
    const regionHotels = hotels.filter(h => h.regionId === selectedRegion.id);
    const recommendedHotel = plannerData.accommodation === 'hotel' ? regionHotels[0] : null;

    const days = Array.from({ length: plannerData.days }, (_, dayIndex) => {
      const dayDests = regionDests.slice(dayIndex * 2, dayIndex * 2 + 2);
      const dayFood = regionCulinary[dayIndex];
      const activities = [];

      if (dayIndex === 0) {
        activities.push({ time: '10:00', type: 'arrival', name: { id: `Tiba di ${selectedRegion.name}`, en: `Arrive in ${selectedRegion.name}` }, description: { id: 'Check-in dan orientasi', en: 'Check-in and orientation' } });
      }

      if (dayFood) {
        activities.push({ time: '12:00', type: 'culinary', name: { id: `Makan Siang ‚Äî ${dayFood.name}`, en: `Lunch ‚Äî ${dayFood.name}` }, description: dayFood.description, itemId: dayFood.id, itemType: 'culinary' });
      }

      dayDests.forEach((dest, i) => {
        activities.push({
          time: i === 0 ? '14:00' : '16:30',
          type: dest.category,
          name: { id: dest.name, en: dest.name },
          description: dest.description,
          itemId: dest.id,
          itemType: 'destination'
        });
      });

      if (dayIndex === plannerData.days - 1) {
        activities.push({ time: '11:00', type: 'departure', name: { id: 'Kepulangan', en: 'Departure' }, description: { id: 'Perjalanan kembali', en: 'Return journey' } });
      }

      return {
        day: dayIndex + 1,
        title: { id: `Hari ${dayIndex + 1} ‚Äî ${selectedRegion.name}`, en: `Day ${dayIndex + 1} ‚Äî ${selectedRegion.name}` },
        activities
      };
    });

    setItinerary(days);
    updatePlannerData({ itinerary: days, selectedHotel: recommendedHotel });
    setGenerating(false);
  };

  const removeActivity = (dayIndex: number, actIndex: number) => {
    if (!itinerary) return;
    const updated = itinerary.map((day, di) => {
      if (di !== dayIndex) return day;
      return { ...day, activities: day.activities.filter((_: any, ai: number) => ai !== actIndex) };
    });
    setItinerary(updated);
  };

  const saveItinerary = () => {
    try {
      localStorage.setItem('ranaWayItinerary', JSON.stringify({ itinerary, plannerData, savedAt: new Date().toISOString() }));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {}
  };

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('planner', 'title')}</h1>
          <p className="text-cream-300">{t('planner', 'subtitle')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-1 space-y-5">
            <div className="bg-white rounded-xl border border-cream-200 p-6">
              <h2 className="font-bold text-charcoal mb-3">{language === 'id' ? 'Atur Perjalananmu' : 'Set Up Your Trip'}</h2>

              {/* 3-step stepper indicator */}
              <ol className="flex items-center gap-2 mb-6" aria-label={language === 'id' ? 'Langkah perencanaan' : 'Planning steps'}>
                {[
                  { n: 1, label: language === 'id' ? 'Tujuan' : 'Where' },
                  { n: 2, label: language === 'id' ? 'Budget' : 'Who' },
                  { n: 3, label: language === 'id' ? 'Minat' : 'Interests' },
                ].map((s, i) => (
                  <li key={s.n} className="flex items-center gap-2 flex-1">
                    <button
                      onClick={() => setStep(s.n)}
                      aria-current={step === s.n ? 'step' : undefined}
                      className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold flex-shrink-0 transition-colors ${
                        step === s.n ? 'bg-maroon text-white' : step > s.n ? 'bg-maroon/20 text-maroon' : 'bg-cream-200 text-gray-700'
                      }`}
                      aria-label={`${language === 'id' ? 'Langkah' : 'Step'} ${s.n}: ${s.label}`}
                    >
                      {s.n}
                    </button>
                    <span className={`text-xs font-medium ${step === s.n ? 'text-charcoal' : 'text-gray-600'} hidden sm:inline`}>{s.label}</span>
                    {i < 2 && <div className="flex-1 h-px bg-cream-300" aria-hidden="true" />}
                  </li>
                ))}
              </ol>

              {/* Step 1 ó Where & how long */}
              {step === 1 && (
                <div role="group" aria-label={language === 'id' ? 'Langkah 1: Tujuan dan durasi' : 'Step 1: Destination and duration'}>
                  {/* Destination */}
                  <div className="mb-4">
                    <label htmlFor="planner-region" className="text-sm text-gray-700 font-medium block mb-2">
                      {t('planner', 'destination')} <span className="text-red-600" aria-hidden="true">*</span><span className="sr-only">{language === 'id' ? '(wajib)' : '(required)'}</span>
                    </label>
                    <select id="planner-region" required value={plannerData.destinationRegionId || ''}
                      onChange={e => updatePlannerData({ destinationRegionId: e.target.value, destination: regions.find(r => r.id === e.target.value)?.name || '' })}
                      className="input-field py-2.5 text-sm">
                      <option value="">{language === 'id' ? 'Pilih Wilayah' : 'Select Region'}</option>
                      {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                  </div>

                  {/* Days */}
                  <div className="mb-4">
                    <label id="planner-days" className="text-sm text-gray-700 font-medium block mb-2">{t('planner', 'days')}</label>
                    <div className="flex flex-wrap gap-2" role="group" aria-labelledby="planner-days">
                      {[2,3,4,5,6,7,10].map(d => (
                        <button key={d} onClick={() => updatePlannerData({ days: d })}
                          aria-pressed={plannerData.days === d}
                          className={`min-h-11 min-w-11 px-3 py-2 rounded border text-sm font-medium transition-all ${plannerData.days === d ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Travelers */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <label htmlFor="planner-adults" className="text-sm text-gray-700 font-medium block mb-2">{t('planner', 'adults')}</label>
                      <select id="planner-adults" value={plannerData.adults} onChange={e => updatePlannerData({ adults: Number(e.target.value) })} className="input-field py-2 text-sm">
                        {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="planner-kids" className="text-sm text-gray-700 font-medium block mb-2">{t('planner', 'kids')}</label>
                      <select id="planner-kids" value={plannerData.kids} onChange={e => updatePlannerData({ kids: Number(e.target.value) })} className="input-field py-2 text-sm">
                        {[0,1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Date */}
                  <div className="mb-4">
                    <label htmlFor="planner-date" className="text-sm text-gray-700 font-medium block mb-2">
                      {t('planner', 'tripDate')} <span className="text-gray-600 font-normal">({language === 'id' ? 'tanggal/bulan/tahun' : 'day/month/year'})</span>
                    </label>
                    <input id="planner-date" type="date" value={plannerData.tripDate} min={getTodayString()} onChange={e => updatePlannerData({ tripDate: e.target.value })} className="input-field py-2 text-sm" />
                  </div>

                  <button onClick={() => setStep(2)} disabled={!plannerData.destinationRegionId}
                    className="btn-primary w-full justify-center min-h-11 disabled:opacity-60 disabled:cursor-not-allowed">
                    {language === 'id' ? 'Selanjutnya: Budget' : 'Next: Budget'}
                  </button>
                  {!plannerData.destinationRegionId && (
                    <p className="text-sm text-gray-700 bg-cream-100 rounded px-3 py-2 mt-2" role="status">
                      {language === 'id' ? 'Pilih wilayah tujuan untuk melanjutkan' : 'Select a destination region to continue'}
                    </p>
                  )}
                </div>
              )}

              {/* Step 2 ó Budget & accommodation */}
              {step === 2 && (
                <div role="group" aria-label={language === 'id' ? 'Langkah 2: Budget dan akomodasi' : 'Step 2: Budget and accommodation'}>
                  <fieldset className="mb-4">
                    <legend className="text-sm text-gray-700 font-medium mb-2">{t('planner', 'budget')}</legend>
                    <div className="space-y-2">
                      {[
                        { value: 'low', label: t('planner', 'budgetLow') },
                        { value: 'medium', label: t('planner', 'budgetMedium') },
                        { value: 'high', label: t('planner', 'budgetHigh') },
                      ].map(opt => (
                        <label key={opt.value} className={`flex items-center gap-2 p-2.5 min-h-11 rounded border cursor-pointer text-sm transition-all ${plannerData.budget === opt.value ? 'border-maroon bg-maroon/5' : 'border-cream-200 hover:border-maroon/50'}`}>
                          <input type="radio" name="budget" value={opt.value} checked={plannerData.budget === opt.value} onChange={() => updatePlannerData({ budget: opt.value })} className="text-maroon w-4 h-4" />
                          <span className="text-charcoal text-xs">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* Accommodation */}
                  <div className="mb-4">
                    <label htmlFor="planner-accommodation" className="text-sm text-gray-700 font-medium block mb-2">{t('planner', 'accommodation')}</label>
                    <select id="planner-accommodation" value={plannerData.accommodation} onChange={e => updatePlannerData({ accommodation: e.target.value })} className="input-field py-2 text-sm">
                      <option value="hotel">{language === 'id' ? 'Hotel' : 'Hotel'}</option>
                      <option value="homestay">{language === 'id' ? 'Homestay' : 'Homestay'}</option>
                      <option value="resort">{language === 'id' ? 'Resort' : 'Resort'}</option>
                      <option value="own">{language === 'id' ? 'Atur Sendiri' : 'Self-arranged'}</option>
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <button onClick={() => setStep(1)} className="btn-ghost min-h-11 flex-1 justify-center">
                      {language === 'id' ? '? Kembali' : '? Back'}
                    </button>
                    <button onClick={() => setStep(3)} className="btn-primary min-h-11 flex-1 justify-center">
                      {language === 'id' ? 'Selanjutnya: Minat' : 'Next: Interests'}
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 ó Interests & generate */}
              {step === 3 && (
                <div role="group" aria-label={language === 'id' ? 'Langkah 3: Minat dan buat itinerary' : 'Step 3: Interests and generate'}>
                  <div className="mb-4">
                    <p id="planner-interests-label" className="text-sm text-gray-700 font-medium mb-2">{t('planner', 'interests')}</p>
                    <div className="flex flex-wrap gap-2" role="group" aria-labelledby="planner-interests-label">
                      {Object.entries(categoryMap).map(([key, cat]) => {
                        const isSelected = plannerData.interests.includes(key);
                        return (
                          <button key={key}
                            onClick={() => updatePlannerData({ interests: isSelected ? plannerData.interests.filter((i: string) => i !== key) : [...plannerData.interests, key] })}
                            aria-pressed={isSelected}
                            className={`flex items-center gap-1.5 px-3 min-h-11 rounded-full border text-xs font-medium transition-all ${isSelected ? 'bg-maroon border-maroon text-white' : 'border-cream-300 text-charcoal hover:border-maroon'}`}>
                            {cat.icon} {cat[language as 'id' | 'en'] || cat.id}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <button onClick={() => setStep(2)} className="btn-ghost min-h-11 flex-1 justify-center">
                      {language === 'id' ? '? Kembali' : '? Back'}
                    </button>
                  </div>

                  <button onClick={generateItinerary} disabled={generating}
                    className="btn-primary w-full justify-center py-3.5 min-h-11 disabled:opacity-60 disabled:cursor-not-allowed">
                    {generating ? <><Loader size={16} className="animate-spin" /> {t('planner', 'generatingItinerary')}</> : <><Calendar size={16} /> {t('planner', 'generateItinerary')}</>}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Itinerary */}
          <div className="lg:col-span-2">
            {!itinerary ? (
              <div className="bg-white rounded-xl border border-cream-200 p-12 text-center">
                <div className="text-6xl mb-4">üóìÔ∏ù</div>
                <h3 className="text-xl font-bold text-charcoal mb-2">{t('planner', 'itinerary')}</h3>
                <p className="text-gray-700 text-sm">{language === 'id' ? 'Isi form di kiri dan klik "Buat Itinerary" untuk mulai' : 'Fill the form on the left and click "Generate Itinerary" to start'}</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-charcoal">{t('planner', 'itinerary')}</h2>
                  <button onClick={saveItinerary} className="flex items-center gap-2 btn-secondary text-sm py-2 px-4">
                    <Save size={14} /> {saved ? t('planner', 'itinerarySaved') : t('planner', 'saveItinerary')}
                  </button>
                </div>

                {/* Weather note */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800 flex items-center gap-2">
                  üå§Ô∏ù {t('planner', 'weatherNote')}
                  <Link to="/weather" className="text-blue-600 font-medium hover:underline ml-1">{language === 'id' ? 'Cek Cuaca' : 'Check Weather'}</Link>
                </div>

                {itinerary.map(day => (
                  <div key={day.day} className="bg-white rounded-xl border border-cream-200 overflow-hidden">
                    <div className="bg-maroon text-white px-5 py-3 flex items-center gap-3">
                      <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">{day.day}</span>
                      <span className="font-semibold">{day.title[language]}</span>
                    </div>
                    <div className="divide-y divide-cream-100">
                      {day.activities.map((activity: any, actIndex: number) => (
                        <div key={actIndex} className="flex items-start gap-4 px-5 py-4 group">
                          <div className="text-xs font-mono text-maroon font-bold w-12 flex-shrink-0 mt-0.5">{activity.time}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm">{getCategoryIcon(activity.type)}</span>
                              <div className="font-medium text-charcoal text-sm">{activity.name[language]}</div>
                            </div>
                            <div className="text-xs text-gray-700 mt-0.5 line-clamp-1">{activity.description[language]}</div>
                            {activity.itemType === 'destination' && (
                              <Link to={`/destinations/${activity.itemId}`} className="text-xs text-maroon hover:underline mt-0.5 inline-flex items-center gap-0.5">
                                {language === 'id' ? 'Lihat Detail' : 'View Detail'} <ChevronRight size={11} />
                              </Link>
                            )}
                          </div>
                          <button onClick={() => removeActivity(itinerary.indexOf(day), actIndex)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-600 p-1 flex-shrink-0">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex gap-3">
                  <Link to="/trips" className="btn-primary flex-1 justify-center py-3">
                    {language === 'id' ? 'Lihat Paket Trip' : 'View Trip Packages'} <ChevronRight size={15} />
                  </Link>
                  <Link to="/ai-assistant" className="btn-outline flex-1 justify-center py-3">
                    {language === 'id' ? 'Tanya AI Assistant' : 'Ask AI Assistant'}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
