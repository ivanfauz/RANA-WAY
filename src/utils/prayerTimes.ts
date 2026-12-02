/**
 * Astronomical prayer time calculation (deterministic, offline).
 * Standard method: Perhitungan hisab — similar to Kemenag (20° twilight angle,
 * 18° for Fajr, and Shafi'i Asr shadow factor 1).
 *
 * Accuracy note: rounded to the minute, ±1–2 min vs official Kemenag tables.
 */

const DEG = Math.PI / 180;

function julianDay(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

function sunPosition(jd: number): { declination: number; equation: number } {
  const D = jd - 2451545.0;
  const g = (357.529 + 0.98560028 * D) % 360;
  const q = (280.459 + 0.98564736 * D) % 360;
  const L = (q + 1.915 * Math.sin(g * DEG) + 0.020 * Math.sin(2 * g * DEG)) % 360;
  const e = 23.439 - 0.00000036 * D;
  const RA = (Math.atan2(Math.cos(e * DEG) * Math.sin(L * DEG), Math.cos(L * DEG)) / DEG) / 15;
  const decl = Math.asin(Math.sin(e * DEG) * Math.sin(L * DEG)) / DEG;
  const EqT = q / 15 - ((RA % 24 + 24) % 24);
  return { declination: decl, equation: EqT };
}

function hourAngle(altitudeDeg: number, lat: number, decl: number): number {
  // Standard formula: cos(H) = (sin(alt) − sin(lat)·sin(decl)) / (cos(lat)·cos(decl))
  // alt is negative for twilight angles below the horizon (e.g. −20° for Fajr).
  const alt = altitudeDeg * DEG;
  const cosH = (Math.sin(alt) - Math.sin(lat * DEG) * Math.sin(decl * DEG)) /
    (Math.cos(lat * DEG) * Math.cos(decl * DEG));
  if (cosH > 1 || cosH < -1) return NaN;
  return Math.acos(cosH) / DEG / 15;
}

export interface PrayerTimesResult {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

/**
 * Compute prayer times for a coordinate and date (local time).
 * @param lat    Latitude (e.g. -0.95 for Padang)
 * @param lng    Longitude (e.g. 100.35)
 * @param tz     Timezone offset in hours (Indonesia WIB = 7, WITA = 8, WIT = 9)
 * @param date   Date to compute for (defaults today)
 */
export function computePrayerTimes(
  lat: number,
  lng: number,
  tz: number = 7,
  date: Date = new Date()
): PrayerTimesResult {
  const jd = Math.floor(julianDay(date) - 0.5) + 0.5;
  const { declination: decl, equation: eq } = sunPosition(jd - tz / 24);

  // Dhuhr: solar noon
  const dhuhr = 12 + tz - lng / 15 - eq + 2 / 60; // +2 min ihtiyat

  // Fajr: 20° twilight (Kemenag), Isha: 18°
  const fajrH = hourAngle(-20, lat, decl);
  const ishaH = hourAngle(-18, lat, decl);
  // Sunrise/sunset: −0.833° (refraction + solar radius)
  const riseH = hourAngle(-0.833, lat, decl);
  // Asr: Shafi'i shadow factor = 1 → altitude = arccot(1 + tan|lat−decl|), positive
  const asrAlt = Math.atan(1 / (1 + Math.tan(Math.abs(lat - decl) * DEG))) / DEG;
  const asrH = hourAngle(asrAlt, lat, decl);

  const solarNoon = dhuhr;
  const toTime = (H: number, sign: -1 | 1): string => {
    if (isNaN(H)) return '--:--';
    const t = solarNoon + sign * H;
    const hours = Math.floor(((t % 24) + 24) % 24);
    const minutes = Math.round((t - Math.floor(t)) * 60);
    const h2 = minutes === 60 ? (hours + 1) % 24 : hours;
    const m2 = minutes === 60 ? 0 : minutes;
    return `${String(h2).padStart(2, '0')}:${String(m2).padStart(2, '0')}`;
  };

  return {
    fajr: toTime(fajrH, -1),
    sunrise: toTime(riseH, -1),
    dhuhr: toTime(0, 1),
    asr: toTime(asrH, 1),
    maghrib: toTime(riseH, 1),
    isha: toTime(ishaH, 1),
  };
}

/** Timezone offset for West/Central/East Indonesia by longitude (approx). */
export function indonesiaTimezone(lng: number): number {
  if (lng >= 135) return 9;   // WIT
  if (lng >= 120) return 8;   // WITA
  return 7;                   // WIB
}

/**
 * Countdown string to the next prayer, e.g. "1 jam 24 menit".
 */
export function nextPrayerCountdown(nextTime: string, lang: 'id' | 'en', now: Date = new Date()): string {
  if (!nextTime || nextTime === '--:--') return '';
  const [h, m] = nextTime.split(':').map(Number);
  const target = new Date(now);
  target.setHours(h, m, 0, 0);
  let diff = target.getTime() - now.getTime();
  if (diff < 0) diff += 24 * 3600 * 1000; // next-day fajr
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  if (lang === 'id') {
    return hours > 0 ? `${hours} jam ${minutes} menit lagi` : `${minutes} menit lagi`;
  }
  return hours > 0 ? `in ${hours}h ${minutes}m` : `in ${minutes}m`;
}
