import { destinations } from '../data/destinations';
import { culinary } from '../data/culinary';
import { hotels } from '../data/hotels';
import { mosques } from '../data/mosques';
import { regions } from '../data/regions';
import { trips } from '../data/trips';
import { events } from '../data/events';

export interface AIResponse {
  text: string;
  recommendations?: any[];
  type: 'text' | 'destinations' | 'hotels' | 'culinary' | 'mosques' | 'itinerary' | 'trips' | 'events' | 'regions';
  relatedLinks?: { label: string; path: string }[];
}

const normalize = (str: string) => str.toLowerCase().replace(/[^\w\s]/g, ' ');

const containsAny = (text: string, keywords: string[]) =>
  keywords.some(kw => normalize(text).includes(normalize(kw)));

// Region keyword mapping
const regionKeywords: Record<string, string[]> = {
  'kota-padang': ['padang', 'ibu kota', 'capital'],
  'kota-bukittinggi': ['bukittinggi', 'jam gadang', 'ngarai sianok', 'sianok'],
  'kota-padang-panjang': ['padang panjang', 'sate mak syukur'],
  'kota-payakumbuh': ['payakumbuh', 'harau', 'lembah harau'],
  'kota-pariaman': ['pariaman', 'tabuik'],
  'kota-sawahlunto': ['sawahlunto', 'tambang', 'mine'],
  'kota-solok': ['solok', 'beras solok'],
  'kabupaten-agam': ['agam', 'maninjau', 'danau maninjau', 'puncak lawang', 'kelok 44'],
  'kabupaten-lima-puluh-kota': ['lima puluh kota', 'harau', 'kelok 9', 'lembah harau'],
  'kabupaten-tanah-datar': ['tanah datar', 'pagaruyung', 'pariangan', 'singkarak', 'batusangkar'],
  'kabupaten-pesisir-selatan': ['pesisir selatan', 'mandeh', 'kawasan mandeh', 'painan'],
  'kabupaten-solok': ['kabupaten solok', 'alahan panjang', 'danau diatas', 'danau dibawah', 'kebun teh'],
  'kabupaten-kepulauan-mentawai': ['mentawai', 'surfing', 'katiet', 'siberut'],
  'kabupaten-sijunjung': ['sijunjung', 'silokek', 'geopark'],
  'kabupaten-pasaman-barat': ['pasaman barat', 'pantai sasak', 'talamau'],
  'kabupaten-pasaman': ['pasaman', 'imam bonjol', 'bonjol', 'khatulistiwa'],
  'kabupaten-solok-selatan': ['solok selatan', 'seribu rumah gadang', 'rumah gadang'],
  'kabupaten-dharmasraya': ['dharmasraya', 'danau hijau'],
  'kabupaten-padang-pariaman': ['padang pariaman', 'nyarai', 'air terjun nyarai']
};

const detectRegion = (message: string): string | null => {
  for (const [regionId, keywords] of Object.entries(regionKeywords)) {
    if (containsAny(message, keywords)) return regionId;
  }
  return null;
};

export const processMessage = (
  message: string,
  language: 'id' | 'en' = 'id'
): AIResponse => {
  const msg = normalize(message);

  // ---- WEATHER / RAIN ALTERNATIVES ----
  if (containsAny(msg, ['hujan', 'rain', 'cuaca buruk', 'bad weather', 'cuaca', 'weather', 'basah', 'wet'])) {
    const alternatives = destinations
      .filter(d => d.category === 'culture' || d.tags?.includes('museum') || d.tags?.includes('indoor'))
      .slice(0, 4);
    const culinaryAlts = culinary.slice(0, 3);
    const combined = [...alternatives, ...culinaryAlts];

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🌧️ Cuaca sedang tidak bersahabat? Jangan khawatir! Berikut alternatif aktivitas indoor yang bisa kamu nikmati di Sumatera Barat:'
        : "🌧️ Bad weather? Don't worry! Here are some indoor activity alternatives you can enjoy in West Sumatra:",
      recommendations: combined,
      relatedLinks: [
        { label: language === 'id' ? 'Cek Cuaca' : 'Check Weather', path: '/weather' },
        { label: language === 'id' ? 'Destinasi Budaya' : 'Cultural Destinations', path: '/destinations' }
      ]
    };
  }

  // ---- MOSQUE / PRAYER ----
  if (containsAny(msg, ['masjid', 'mosque', 'solat', 'salat', 'prayer', 'kiblat', 'qibla', 'ibadah', 'worship', 'muslim'])) {
    const detectedRegion = detectRegion(msg);
    const filteredMosques = detectedRegion
      ? mosques.filter(m => m.regionId === detectedRegion)
      : mosques.slice(0, 5);

    return {
      type: 'mosques',
      text: language === 'id'
        ? '🕌 Berikut masjid-masjid yang bisa kamu kunjungi di Sumatera Barat:'
        : '🕌 Here are mosques you can visit in West Sumatra:',
      recommendations: filteredMosques.length > 0 ? filteredMosques : mosques.slice(0, 5),
      relatedLinks: [
        { label: language === 'id' ? 'Finder Masjid' : 'Mosque Finder', path: '/mosques' },
        { label: language === 'id' ? 'Jadwal Salat' : 'Prayer Times', path: '/prayer-times' },
        { label: 'Qibla', path: '/qibla' }
      ]
    };
  }

  // ---- HALAL FOOD ----
  if (containsAny(msg, ['halal', 'makanan halal', 'halal food', 'muslim friendly food', 'makan', 'kuliner', 'food', 'restoran', 'restaurant', 'eat', 'dining'])) {
    const detectedRegion = detectRegion(msg);
    const filteredCulinary = detectedRegion
      ? culinary.filter(c => c.regionId === detectedRegion && c.halal)
      : culinary.filter(c => c.halal).sort((a, b) => b.rating - a.rating).slice(0, 6);

    return {
      type: 'culinary',
      text: language === 'id'
        ? '🍛 Berikut rekomendasi kuliner halal terbaik di Sumatera Barat. Semua masakan Minangkabau secara tradisional menggunakan bahan-bahan halal!'
        : '🍛 Here are the best halal culinary recommendations in West Sumatra. All Minangkabau cuisine traditionally uses halal ingredients!',
      recommendations: filteredCulinary,
      relatedLinks: [
        { label: language === 'id' ? 'Semua Kuliner' : 'All Culinary', path: '/culinary' }
      ]
    };
  }

  // ---- FAMILY TRIP ----
  if (containsAny(msg, ['keluarga', 'family', 'anak', 'children', 'kids', 'child', 'bawa anak', 'family trip'])) {
    const familyHotels = hotels.filter(h => h.familyFriendly && h.muslimFriendly).slice(0, 4);
    const familyDestinations = destinations.filter(d =>
      d.tags?.some(t => ['family', 'beach', 'lake', 'nature'].includes(t))
    ).slice(0, 4);

    return {
      type: 'hotels',
      text: language === 'id'
        ? '👨‍👩‍👧‍👦 Untuk liburan keluarga, berikut hotel family-friendly dan Muslim-friendly terbaik di Sumatera Barat. Saya juga rekomendasikan paket trip Bukittinggi Family Escape!'
        : '👨‍👩‍👧‍👦 For a family holiday, here are the best family-friendly and Muslim-friendly hotels in West Sumatra. I also recommend the Bukittinggi Family Escape trip package!',
      recommendations: [...familyHotels, ...familyDestinations.slice(0, 2)],
      relatedLinks: [
        { label: language === 'id' ? 'Paket Trip Keluarga' : 'Family Trip Packages', path: '/trips' },
        { label: language === 'id' ? 'Hotel Keluarga' : 'Family Hotels', path: '/hotels' },
        { label: 'Trip Planner', path: '/planner' }
      ]
    };
  }

  // ---- HOTEL ----
  if (containsAny(msg, ['hotel', 'resort', 'penginapan', 'menginap', 'stay', 'accommodation', 'lodging', 'villa'])) {
    const detectedRegion = detectRegion(msg);
    const filteredHotels = detectedRegion
      ? hotels.filter(h => h.regionId === detectedRegion)
      : hotels.sort((a, b) => b.rating - a.rating).slice(0, 5);

    const isFamily = containsAny(msg, ['keluarga', 'family', 'anak', 'kids']);
    const finalHotels = isFamily ? filteredHotels.filter(h => h.familyFriendly) : filteredHotels;

    return {
      type: 'hotels',
      text: language === 'id'
        ? `🏨 Berikut rekomendasi hotel${isFamily ? ' keluarga' : ''} terbaik${detectedRegion ? ` di ${regions.find(r => r.id === detectedRegion)?.name || ''}` : ' di Sumatera Barat'}:`
        : `🏨 Here are the best${isFamily ? ' family' : ''} hotel recommendations${detectedRegion ? ` in ${regions.find(r => r.id === detectedRegion)?.name || ''}` : ' in West Sumatra'}:`,
      recommendations: (finalHotels.length > 0 ? finalHotels : filteredHotels).slice(0, 5),
      relatedLinks: [
        { label: language === 'id' ? 'Semua Hotel' : 'All Hotels', path: '/hotels' }
      ]
    };
  }

  // ---- NATURE ----
  if (containsAny(msg, ['alam', 'nature', 'gunung', 'mountain', 'danau', 'lake', 'pantai', 'beach', 'air terjun', 'waterfall', 'hutan', 'forest', 'lembah', 'valley'])) {
    const detectedRegion = detectRegion(msg);
    const natureDestinations = detectedRegion
      ? destinations.filter(d => d.regionId === detectedRegion && d.category === 'nature')
      : destinations.filter(d => d.category === 'nature').sort((a, b) => b.rating - a.rating).slice(0, 6);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🌿 Sumatera Barat memiliki keindahan alam yang luar biasa! Berikut destinasi alam terbaik:'
        : '🌿 West Sumatra has extraordinary natural beauty! Here are the best nature destinations:',
      recommendations: natureDestinations,
      relatedLinks: [
        { label: language === 'id' ? 'Semua Destinasi Alam' : 'All Nature Destinations', path: '/destinations' },
        { label: 'Explore', path: '/explore' }
      ]
    };
  }

  // ---- CULTURE ----
  if (containsAny(msg, ['budaya', 'culture', 'sejarah', 'history', 'adat', 'heritage', 'minangkabau', 'museum', 'traditional', 'tradisional'])) {
    const cultureDestinations = destinations
      .filter(d => d.category === 'culture')
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🏛️ Sumatera Barat kaya akan budaya Minangkabau yang unik! Berikut destinasi budaya terbaik:'
        : '🏛️ West Sumatra is rich with unique Minangkabau culture! Here are the best cultural destinations:',
      recommendations: cultureDestinations,
      relatedLinks: [
        { label: language === 'id' ? 'Destinasi Budaya' : 'Cultural Destinations', path: '/destinations' }
      ]
    };
  }

  // ---- ADVENTURE ----
  if (containsAny(msg, ['adventure', 'petualangan', 'hiking', 'trekking', 'surfing', 'rafting', 'climbing', 'camping', 'paralayang', 'paragliding', 'off-road', 'extreme'])) {
    const adventureDestinations = destinations
      .filter(d => d.category === 'adventure' || d.tags?.some(t => ['hiking', 'trekking', 'surfing', 'rafting', 'climbing', 'camping'].includes(t)))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🧗 Sumatera Barat penuh dengan petualangan seru! Dari paralayang di Puncak Lawang hingga surfing di Mentawai:'
        : '🧗 West Sumatra is full of exciting adventures! From paragliding at Puncak Lawang to surfing in Mentawai:',
      recommendations: adventureDestinations,
      relatedLinks: [
        { label: language === 'id' ? 'Paket Trip Petualangan' : 'Adventure Trip Packages', path: '/trips' }
      ]
    };
  }

  // ---- SPECIFIC REGION: PADANG ----
  if (containsAny(msg, ['padang', 'what can i do in padang', 'apa yang bisa dilakukan di padang'])) {
    const padangDestinations = destinations.filter(d => d.regionId === 'kota-padang');
    const padangCulinary = culinary.filter(c => c.regionId === 'kota-padang').slice(0, 3);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🌆 Kota Padang menawarkan banyak hal menarik! Dari Pantai Padang yang indah, wisata pulau, hingga kuliner legendaris:'
        : '🌆 Padang city offers many exciting things! From beautiful Pantai Padang, island tours, to legendary cuisine:',
      recommendations: [...padangDestinations.slice(0, 4), ...padangCulinary],
      relatedLinks: [
        { label: language === 'id' ? 'Jelajahi Padang' : 'Explore Padang', path: '/explore' },
        { label: language === 'id' ? 'Hotel di Padang' : 'Hotels in Padang', path: '/hotels' }
      ]
    };
  }

  // ---- SPECIFIC REGION: BUKITTINGGI ----
  if (containsAny(msg, ['bukittinggi', 'jam gadang', 'ngarai sianok'])) {
    const bukittinggiDests = destinations.filter(d => d.regionId === 'kota-bukittinggi');
    const bukittinggiHotels = hotels.filter(h => h.regionId === 'kota-bukittinggi');

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🕰️ Bukittinggi adalah kota wisata paling ikonik di Sumatera Barat dengan Jam Gadang dan Ngarai Sianok yang memukau!'
        : '🕰️ Bukittinggi is the most iconic tourist city in West Sumatra with the magnificent Jam Gadang and Sianok Canyon!',
      recommendations: [...bukittinggiDests, ...bukittinggiHotels.slice(0, 2)],
      relatedLinks: [
        { label: language === 'id' ? 'Paket Trip Bukittinggi' : 'Bukittinggi Trip Package', path: '/trips/bukittinggi-family-escape' }
      ]
    };
  }

  // ---- TRIP / ITINERARY ----
  if (containsAny(msg, ['trip', 'paket', 'wisata', 'itinerary', 'rencana', 'plan', 'liburan', 'holiday', 'vacation', 'tour', 'perjalanan', 'travel', 'hari', 'days'])) {
    const featuredTrips = trips.slice(0, 4);

    return {
      type: 'trips',
      text: language === 'id'
        ? '✈️ Berikut paket trip terbaik di Sumatera Barat. Atau gunakan Trip Planner untuk membuat itinerary personal!'
        : '✈️ Here are the best trip packages in West Sumatra. Or use the Trip Planner to create a personal itinerary!',
      recommendations: featuredTrips,
      relatedLinks: [
        { label: 'Trip Planner', path: '/planner' },
        { label: language === 'id' ? 'Semua Trip' : 'All Trips', path: '/trips' }
      ]
    };
  }

  // ---- EVENTS ----
  if (containsAny(msg, ['event', 'festival', 'acara', 'kalender', 'calendar', 'tabuik', 'maulid', 'ramadan', 'budaya', 'tradisi', 'tradition'])) {
    return {
      type: 'events',
      text: language === 'id'
        ? '🎉 Sumatera Barat memiliki banyak event budaya dan Islam yang menarik sepanjang tahun:'
        : '🎉 West Sumatra has many interesting cultural and Islamic events throughout the year:',
      recommendations: events.slice(0, 5),
      relatedLinks: [
        { label: language === 'id' ? 'Semua Event' : 'All Events', path: '/events' }
      ]
    };
  }

  // ---- SHOPPING ----
  if (containsAny(msg, ['belanja', 'shopping', 'oleh-oleh', 'souvenir', 'kerajinan', 'craft', 'pasar', 'market', 'beli', 'buy'])) {
    const shoppingRegions = regions.filter(r => r.categories?.includes('shopping'));
    const shoppingDests = destinations.filter(d => d.category === 'shopping' || d.tags?.some(t => ['shopping', 'market', 'souvenir'].includes(t))).slice(0, 4);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🛍️ Sumatera Barat terkenal dengan kerajinan songket, sulaman, dan oleh-oleh khas Minangkabau. Destinasi belanja terbaik:'
        : '🛍️ West Sumatra is famous for songket weaving, embroidery, and Minangkabau souvenirs. Best shopping destinations:',
      recommendations: shoppingDests.length > 0 ? shoppingDests : destinations.filter(d => d.regionId === 'kota-bukittinggi').slice(0, 4),
      relatedLinks: [
        { label: language === 'id' ? "RANA WAY'S" : "RANA WAY'S", path: '/rana-ways' }
      ]
    };
  }

  // ---- DEFAULT / GENERAL ----
  const topDestinations = destinations.sort((a, b) => b.rating - a.rating).slice(0, 6);

  return {
    type: 'destinations',
    text: language === 'id'
      ? `🌟 Terima kasih sudah bertanya! Sumatera Barat adalah surga wisata dengan keindahan alam, budaya Minangkabau, dan kuliner yang lezat. Berikut beberapa destinasi terbaik:\n\nKamu juga bisa mencoba: menanyakan destinasi spesifik seperti "Apa yang ada di Bukittinggi?", "Rekomendasi hotel keluarga", "Kuliner halal", atau "Rencanakan trip 3 hari".`
      : `🌟 Thanks for asking! West Sumatra is a tourism paradise with natural beauty, Minangkabau culture, and delicious cuisine. Here are some top destinations:\n\nYou can also try asking: specific destinations like "What's in Bukittinggi?", "Family hotel recommendations", "Halal food", or "Plan a 3-day trip".`,
    recommendations: topDestinations,
    relatedLinks: [
      { label: language === 'id' ? 'Jelajahi' : 'Explore', path: '/explore' },
      { label: 'Trip Planner', path: '/planner' }
    ]
  };
};

export default processMessage;
