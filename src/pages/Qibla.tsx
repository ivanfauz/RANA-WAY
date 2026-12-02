import React, { useState, useEffect } from 'react';
import { Smartphone, Compass as CompassIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import useSEO from '../hooks/useSEO';
import { regions } from '../data/regions';

const Qibla = () => {
  const { t, language } = useLanguage();
  useSEO({
    title: 'Arah Kiblat',
    description: language === 'id' ? 'Arah kiblat akurat dari wilayah Sumatera Barat dengan kompas sensor perangkat dan panduan langkah demi langkah.' : 'Accurate qibla direction from West Sumatra regions with device-sensor compass and step-by-step guide.',
  });

  const [selectedRegion, setSelectedRegion] = useState('kota-padang');
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [sensorAvailable, setSensorAvailable] = useState(false);
  const [sensorError, setSensorError] = useState('');
  const [sensorActive, setSensorActive] = useState(false);

  // Qibla directions (approximate degrees from North) for each region
  const qiblaDirections: Record<string, number> = {
    'kota-padang': 292,
    'kota-bukittinggi': 291,
    'kota-padang-panjang': 291,
    'kota-payakumbuh': 290,
    'kota-pariaman': 292,
    'kota-sawahlunto': 290,
    'kota-solok': 290,
    'kabupaten-agam': 291,
    'kabupaten-lima-puluh-kota': 290,
    'kabupaten-tanah-datar': 291,
    'kabupaten-pesisir-selatan': 292,
    'kabupaten-solok': 290,
    'kabupaten-kepulauan-mentawai': 293,
    'kabupaten-sijunjung': 289,
    'kabupaten-pasaman-barat': 292,
    'kabupaten-pasaman': 291,
    'kabupaten-solok-selatan': 289,
    'kabupaten-dharmasraya': 288,
    'kabupaten-padang-pariaman': 292,
  };

  const direction = qiblaDirections[selectedRegion] || 291;
  const regionName = regions.find(r => r.id === selectedRegion)?.name || '';

  // Live compass heading from device orientation sensor
  useEffect(() => {
    if (!sensorActive) return;
    const handler = (e: DeviceOrientationEvent) => {
      if (e.webkitCompassHeading != null && typeof e.webkitCompassHeading === 'number') {
        // iOS: webkitCompassHeading is already heading (0 = North)
        setDeviceHeading(e.webkitCompassHeading);
        setSensorAvailable(true);
      } else if (e.alpha != null) {
        // Android/Chrome: alpha is counter-clockwise from North → invert
        setDeviceHeading(360 - e.alpha);
        setSensorAvailable(true);
      }
    };
    window.addEventListener('deviceorientation', handler, true);
    return () => window.removeEventListener('deviceorientation', handler, true);
  }, [sensorActive]);

  const enableSensor = async () => {
    setSensorError('');
    // iOS 13+ requires explicit permission request
    const DOE = (window as unknown as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } }).DeviceOrientationEvent;
    try {
      if (DOE && typeof DOE.requestPermission === 'function') {
        const res = await DOE.requestPermission();
        if (res !== 'granted') {
          setSensorError(language === 'id' ? 'Izin sensor kompas ditolak' : 'Compass sensor permission denied');
          return;
        }
      }
      setSensorActive(true);
    } catch {
      setSensorError(language === 'id' ? 'Sensor kompas tidak tersedia di perangkat ini' : 'Compass sensor not available on this device');
    }
  };

  // Rotate whole compass so the device's facing direction is up
  const compassRotation = deviceHeading != null ? -deviceHeading : 0;
  // Qibla needle angle relative to device facing
  const relativeQibla = deviceHeading != null ? ((direction - deviceHeading) % 360 + 360) % 360 : direction;
  const isAligned = deviceHeading != null && (relativeQibla < 5 || relativeQibla > 355);

  return (
    <div className="pt-16">
      <div className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-line mb-4" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{t('muslim', 'qibla')}</h1>
          <p className="text-cream-300">{language === 'id' ? 'Arah kiblat untuk setiap wilayah di Sumatera Barat' : 'Qibla direction for each region in West Sumatra'}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Region selector */}
        <div className="mb-8">
          <label htmlFor="qibla-region" className="text-sm font-semibold text-charcoal block mb-3">{t('muslim', 'selectRegion')}</label>
          <select id="qibla-region" value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className="input-field py-3">
            {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>

        {/* Compass */}
        <div className="bg-white rounded-2xl border border-cream-200 p-8 text-center">
          {/* Live compass activation */}
          {!sensorActive && (
            <button onClick={enableSensor}
              className="btn-secondary w-full justify-center min-h-11 mb-6">
              <Smartphone size={16} aria-hidden="true" />
              {language === 'id' ? 'Aktifkan Kompas Perangkat' : 'Enable Device Compass'}
            </button>
          )}
          {sensorActive && !sensorAvailable && (
            <p className="text-sm text-gray-700 bg-cream-100 rounded px-3 py-2 mb-4" role="status">
              {language === 'id' ? 'Menunggu data sensor… Arahkan perangkat ke atas.' : 'Waiting for sensor data… Point your device up.'}
            </p>
          )}
          {sensorError && (
            <p className="text-sm text-red-700 bg-red-50 rounded px-3 py-2 mb-4" role="alert">{sensorError}</p>
          )}

          <div className="relative w-64 h-64 mx-auto mb-6">
            {/* Compass circle — rotates with device when sensor live */}
            <div
              className="w-full h-full rounded-full border-4 border-cream-300 bg-cream-50 flex items-center justify-center relative transition-transform duration-150"
              style={{ transform: `rotate(${compassRotation}deg)` }}
            >
              {/* Cardinal directions */}
              {[
                { label: 'N', style: 'top-2 left-1/2 -translate-x-1/2', color: 'text-red-600' },
                { label: 'S', style: 'bottom-2 left-1/2 -translate-x-1/2', color: 'text-gray-700' },
                { label: 'E', style: 'right-2 top-1/2 -translate-y-1/2', color: 'text-gray-700' },
                { label: 'W', style: 'left-2 top-1/2 -translate-y-1/2', color: 'text-gray-700' },
              ].map(dir => (
                <span key={dir.label} className={`absolute text-xs font-bold ${dir.style} ${dir.color}`}>{dir.label}</span>
              ))}

              {/* North needle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1 h-28 relative -mt-8">
                  <div className="w-1 h-14 bg-red-500 rounded-t-full" />
                  <div className="w-1 h-14 bg-gray-700 rounded-b-full" />
                </div>
              </div>

              {/* Qibla needle — gold, aligned when device faces qibla */}
              <div className="absolute inset-0 flex items-center justify-center"
                style={{ transform: `rotate(${sensorActive ? relativeQibla : direction}deg)` }}>
                <div className={`w-1.5 h-28 relative -mt-8 ${isAligned ? 'animate-pulse' : ''}`}>
                  <div className={`w-1.5 h-14 rounded-t-full ${isAligned ? 'bg-green-600' : 'bg-gold'} opacity-90`} />
                  <div className={`w-1.5 h-14 rounded-b-full ${isAligned ? 'bg-green-600/40' : 'bg-gold/40'}`} />
                </div>
              </div>

              {/* Center dot */}
              <div className="w-4 h-4 bg-charcoal rounded-full z-10 flex items-center justify-center">
                <div className="w-2 h-2 bg-gold rounded-full" />
              </div>
            </div>

            {/* Kaaba icon */}
            <div className="absolute" style={{
              top: '50%', left: '50%',
              transform: `rotate(${sensorActive ? relativeQibla : direction}deg) translateY(-120px) rotate(-${sensorActive ? relativeQibla : direction}deg)`,
              marginLeft: '-16px', marginTop: '-16px'
            }}>
              <div className="w-8 h-8 bg-charcoal rounded flex items-center justify-center text-gold text-sm">🕋</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-4xl font-bold text-charcoal">{direction}°</div>
            <div className="text-lg font-semibold text-maroon">{language === 'id' ? 'dari Utara (searah jarum jam)' : 'from North (clockwise)'}</div>
            <div className="text-gray-700">{regionName}</div>
            {sensorActive && deviceHeading != null && (
              <div className={`text-sm font-medium ${isAligned ? 'text-green-700' : 'text-gray-700'}`} aria-live="polite">
                {isAligned
                  ? (language === 'id' ? '✓ Kamu sedang menghadap Kiblat' : '✓ You are facing the Qibla')
                  : (language === 'id' ? `Putar perangkat ${Math.round(relativeQibla)}° ke kanan` : `Rotate device ${Math.round(relativeQibla)}° clockwise`)}
              </div>
            )}

            <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 mt-4">
              <div className="font-semibold text-charcoal mb-1 flex items-center gap-2">
                <CompassIcon size={16} aria-hidden="true" />
                {language === 'id' ? 'Cara menggunakan:' : 'How to use:'}
              </div>
              <ol className="text-sm text-gray-600 space-y-1 text-left">
                {sensorActive ? (
                  <>
                    <li>1. {language === 'id' ? 'Letakkan perangkat datar di tanganmu' : 'Hold your device flat'}</li>
                    <li>2. {language === 'id' ? 'Putar badan sampai jarum emas menunjuk ke atas' : 'Turn yourself until the gold needle points up'}</li>
                    <li>3. {language === 'id' ? 'Itulah arah Kiblat (Ka\'bah di Mekkah)' : "That is the Qibla direction (Ka'bah in Mecca)"}</li>
                  </>
                ) : (
                  <>
                    <li>1. {language === 'id' ? 'Hadapkan dirimu ke arah Utara' : 'Face North'}</li>
                    <li>2. {language === 'id' ? `Putar ${direction}° searah jarum jam` : `Rotate ${direction}° clockwise`}</li>
                    <li>3. {language === 'id' ? 'Itulah arah Kiblat (Ka\'bah di Mekkah)' : "That is the Qibla direction (Ka'bah in Mecca)"}</li>
                  </>
                )}
              </ol>
            </div>

            <div className="text-sm text-gray-600 mt-4 bg-cream rounded-lg p-3">
              {t('muslim', 'qiblaNote')}
            </div>
          </div>
        </div>

        {/* Distance to Mecca */}
        <div className="bg-white rounded-xl border border-cream-200 p-5 mt-5 text-center">
          <div className="text-2xl mb-2">🕋</div>
          <div className="font-bold text-charcoal">{language === 'id' ? 'Jarak ke Mekkah' : 'Distance to Mecca'}</div>
          <div className="text-3xl font-bold text-maroon mt-1">~7,800 km</div>
          <div className="text-xs text-gray-700 mt-1">{language === 'id' ? 'dari Sumatera Barat' : 'from West Sumatra'}</div>
        </div>
      </div>
    </div>
  );
};

export default Qibla;
