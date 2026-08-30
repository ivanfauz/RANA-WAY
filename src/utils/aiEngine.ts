/**
 * AI Engine - Intent detection and response generation for RANA WAY
 * Comprehensive system for all 19 regions (12 kabupaten + 7 kota) in West Sumatra
 * All powered by local data (no external APIs needed)
 */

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
  type: 'text' | 'destinations' | 'hotels' | 'culinary' | 'mosques' | 'itinerary' | 'trips' | 'events' | 'regions' | 'mixed';
  relatedLinks?: { label: string; path: string }[];
}

const normalize = (str: string): string => 
  str.toLowerCase().trim().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ');

const containsAny = (text: string, keywords: string[]): boolean =>
  keywords.some(kw => normalize(text).includes(normalize(kw)));

// ================================================================================
// COMPREHENSIVE REGION KEYWORD MAPPING - All 19 Regions
// ================================================================================
const regionKeywords: Record<string, string[]> = {
  // ============ KOTA (CITIES) - 7 ============
  'kota-padang': [
    'padang', 'ibu kota', 'capital', 'kota padang',
    'pantai padang', 'jembatan siti nurbaya', 'kota tua', 'pulau pasumpahan', 'pulau pagang', 'gunung padang'
  ],
  'kota-bukittinggi': [
    'bukittinggi', 'jam gadang', 'ngarai sianok', 'sianok', 'fort de kock', 'bukit tinggi',
    'janjang', 'pasar atas', 'benteng de kock'
  ],
  'kota-padang-panjang': [
    'padang panjang', 'sate mak syukur', 'pdikm', 'serambi mekah',
    'desa wisata kubu gadang', 'pendidikan islam'
  ],
  'kota-payakumbuh': [
    'payakumbuh', 'ngalau indah', 'gua ngalau', 'martabak kubang',
    'pongek', 'pacu itiak'
  ],
  'kota-pariaman': [
    'pariaman', 'tabuik', 'pantai gandoriah', 'pulau angso duo',
    'penangkaran penyu', 'festival tabuik'
  ],
  'kota-sawahlunto': [
    'sawahlunto', 'tambang', 'mine', 'kereta api', 'warisan tambang',
    'museum kereta api', 'lubang tambang'
  ],
  'kota-solok': [
    'kota solok', 'solok kota', 'beras solok', 'pulau belibis',
    'taman kota solok'
  ],

  // ============ KABUPATEN (DISTRICTS) - 12 ============
  'kabupaten-agam': [
    'agam', 'maninjau', 'danau maninjau', 'puncak lawang', 'kelok 44',
    'gua kamang', 'kabupaten agam'
  ],
  'kabupaten-lima-puluh-kota': [
    'lima puluh kota', 'harau', 'kelok 9', 'lembah harau', 'lima puluh',
    'sarasah bunta', 'sarasah aka barayun'
  ],
  'kabupaten-tanah-datar': [
    'tanah datar', 'pagaruyung', 'pariangan', 'singkarak', 'batusangkar',
    'istano', 'istana', 'danau singkarak', 'pacu jawi', 'nagari pariangan'
  ],
  'kabupaten-pesisir-selatan': [
    'pesisir selatan', 'mandeh', 'kawasan mandeh', 'painan', 'carocok',
    'pulau setan', 'pantai carocok'
  ],
  'kabupaten-solok': [
    'kabupaten solok', 'alahan panjang', 'danau diatas', 'danau dibawah',
    'kebun teh', 'kopi solok', 'arosuka'
  ],
  'kabupaten-kepulauan-mentawai': [
    'mentawai', 'surfing', 'katiet', 'siberut', 'desa adat',
    'nyang-nyang', 'tuapejat'
  ],
  'kabupaten-sijunjung': [
    'sijunjung', 'silokek', 'geopark', 'muaro sijunjung',
    'geopark silokek'
  ],
  'kabupaten-pasaman-barat': [
    'pasaman barat', 'pantai sasak', 'talamau', 'simpang empat',
    'gunung talamau', 'pohon seribu'
  ],
  'kabupaten-pasaman': [
    'pasaman', 'imam bonjol', 'bonjol', 'khatulistiwa', 'lubuk sikaping',
    'museum tuanku imam bonjol', 'tugu khatulistiwa'
  ],
  'kabupaten-solok-selatan': [
    'solok selatan', 'seribu rumah gadang', 'rumah gadang', 'padang aro',
    'tangsi ampek'
  ],
  'kabupaten-dharmasraya': [
    'dharmasraya', 'danau hijau', 'pulau punjung',
    'arung jeram'
  ],
  'kabupaten-padang-pariaman': [
    'padang pariaman', 'nyarai', 'air terjun nyarai', 'parit malintang',
    'mauluik gadang'
  ]
};

/**
 * Detect which region the user is asking about
 * @param message User input message
 * @returns regionId if detected, null otherwise
 */
const detectRegion = (message: string): string | null => {
  for (const [regionId, keywords] of Object.entries(regionKeywords)) {
    if (containsAny(message, keywords)) return regionId;
  }
  return null;
};

/**
 * Get the region info from regions array
 */
const getRegionInfo = (regionId: string) => {
  return regions.find(r => r.id === regionId);
};

/**
 * Main message processor - Routes user input to appropriate handlers
 */
export const processMessage = (
  message: string,
  language: 'id' | 'en' = 'id'
): AIResponse => {
  const msg = normalize(message);
  const detectedRegion = detectRegion(message);

  // ========== GREETING ==========
  if (containsAny(msg, ['halo', 'hello', 'hi', 'hai', 'pagi', 'siang', 'sore', 'malam', 'selamat', 'assalamu'])) {
    const greetings = language === 'id' ? [
      '🙏 Assalamu alaikum! Saya RANA WAY, AI Travel Planner khusus Sumatra Barat. Siap membantu merencanakan perjalananmu!',
      '👋 Halo! Saya RANA WAY. Mau jelajahi keindahan Sumatra Barat?',
      '✨ Hai! Saya siap membantu Anda menemukan destinasi terbaik di Sumatra Barat.',
      '🌏 Selamat datang! Ada yang bisa saya bantu tentang wisata Sumatra Barat?'
    ] : [
      '🙏 Hello! I\'m RANA WAY, your AI Travel Planner for West Sumatra.',
      '👋 Hi there! I\'m RANA WAY. Want to explore West Sumatra?',
      '✨ Hey! I\'m ready to help you discover the best destinations.',
      '🌏 Welcome! Can I help you with West Sumatra tourism?'
    ];

    return {
      type: 'text',
      text: greetings[Math.floor(Math.random() * greetings.length)],
      relatedLinks: [
        { label: language === 'id' ? 'Mulai Planner' : 'Start Planner', path: '/planner' },
        { label: language === 'id' ? 'Jelajahi' : 'Explore', path: '/explore' }
      ]
    };
  }

  // ========== WEATHER QUERY ==========
  if (containsAny(msg, ['cuaca', 'weather', 'hujan', 'rain', 'cerah', 'sunny', 'forecast'])) {
    return {
      type: 'text',
      text: language === 'id'
        ? '🌧️ Saat ini RANA WAY masih dalam tahap prototype dan belum terhubung dengan layanan cuaca real-time.\n\nTapi saya bisa membantu menyesuaikan itinerary berdasarkan aktivitas indoor atau outdoor yang kamu inginkan! 🌤️'
        : '🌧️ Currently, RANA WAY is in prototype stage and not connected to real-time weather services.\n\nBut I can help adjust your itinerary based on indoor or outdoor activities! 🌤️',
      relatedLinks: [
        { label: language === 'id' ? 'Aktivitas Indoor' : 'Indoor Activities', path: '/destinations' },
        { label: 'Trip Planner', path: '/planner' }
      ]
    };
  }

  // ========== TRAVEL PLANNING ==========
  if (containsAny(msg, ['rencanakan', 'rencana', 'planning', 'buat itinerary', 'liburan', 'trip', 'perjalanan', 'planner'])) {
    return {
      type: 'text',
      text: language === 'id'
        ? '✈️ Bagus! Mari kita rencanakan perjalananmu ke Sumatra Barat.\n\n🎯 Mulai dari sini: Ingin ke kota atau kabupaten mana?'
        : '✈️ Great! Let\'s plan your West Sumatra trip.\n\n🎯 Which city or district would you like to visit?',
      relatedLinks: [
        { label: language === 'id' ? 'Buka Trip Planner' : 'Open Trip Planner', path: '/planner' }
      ]
    };
  }

  // ========== MOSQUE / PRAYER ==========
  if (containsAny(msg, ['masjid', 'mosque', 'solat', 'salat', 'prayer', 'ibadah', 'kiblat', 'qibla'])) {
    const filteredMosques = detectedRegion
      ? mosques.filter(m => m.regionId === detectedRegion)
      : mosques.slice(0, 8);

    return {
      type: 'mosques',
      text: language === 'id'
        ? detectedRegion
          ? `🕌 Masjid-masjid di ${getRegionInfo(detectedRegion)?.name}:`
          : '🕌 Berikut masjid-masjid yang bisa kamu kunjungi di Sumatra Barat:'
        : detectedRegion
          ? `🕌 Mosques in ${getRegionInfo(detectedRegion)?.name}:`
          : '🕌 Here are mosques you can visit in West Sumatra:',
      recommendations: filteredMosques.length > 0 ? filteredMosques : mosques.slice(0, 8),
      relatedLinks: [
        { label: language === 'id' ? 'Finder Masjid' : 'Mosque Finder', path: '/mosques' },
        { label: language === 'id' ? 'Jadwal Salat' : 'Prayer Times', path: '/prayer-times' }
      ]
    };
  }

  // ========== CULINARY & HALAL ==========
  if (containsAny(msg, ['kuliner', 'makan', 'food', 'restoran', 'restaurant', 'khas', 'rendang', 'sate', 'mie', 'halal', 'makanan'])) {
    const isHalal = containsAny(msg, ['halal']);
    const filteredCulinary = detectedRegion
      ? culinary.filter(c => c.regionId === detectedRegion && (!isHalal || c.halal))
      : culinary.filter(c => !isHalal || c.halal).sort((a, b) => b.rating - a.rating).slice(0, 8);

    return {
      type: 'culinary',
      text: language === 'id'
        ? detectedRegion
          ? `🍛 Kuliner khas di ${getRegionInfo(detectedRegion)?.name}:`
          : '🍛 Berikut rekomendasi kuliner terbaik di Sumatra Barat. Semua masakan Minangkabau secara tradisional halal!'
        : detectedRegion
          ? `🍛 Specialty foods in ${getRegionInfo(detectedRegion)?.name}:`
          : '🍛 Here are the best culinary recommendations in West Sumatra. All Minangkabau cuisine is traditionally halal!',
      recommendations: filteredCulinary,
      relatedLinks: [
        { label: language === 'id' ? 'Semua Kuliner' : 'All Culinary', path: '/culinary' }
      ]
    };
  }

  // ========== HOTEL / ACCOMMODATION ==========
  if (containsAny(msg, ['hotel', 'resort', 'penginapan', 'menginap', 'stay', 'accommodation', 'villa', 'menginap di'])) {
    const isFamily = containsAny(msg, ['keluarga', 'family', 'anak']);
    const filteredHotels = detectedRegion
      ? hotels.filter(h => h.regionId === detectedRegion && (!isFamily || h.familyFriendly))
      : hotels.filter(h => !isFamily || h.familyFriendly).sort((a, b) => b.rating - a.rating).slice(0, 8);

    return {
      type: 'hotels',
      text: language === 'id'
        ? detectedRegion
          ? `🏨 Hotel${isFamily ? ' keluarga' : ''} di ${getRegionInfo(detectedRegion)?.name}:`
          : `🏨 Rekomendasi hotel${isFamily ? ' keluarga' : ''} terbaik di Sumatra Barat:`
        : detectedRegion
          ? `🏨 Hotels in ${getRegionInfo(detectedRegion)?.name}:`
          : '🏨 Here are the best hotel recommendations in West Sumatra:',
      recommendations: filteredHotels,
      relatedLinks: [
        { label: language === 'id' ? 'Semua Hotel' : 'All Hotels', path: '/hotels' }
      ]
    };
  }

  // ========== REGION-SPECIFIC DESTINATION QUERIES ==========
  // This is the main handler for "Apa ada di [region]?" type queries
  if (detectedRegion) {
    const regionInfo = getRegionInfo(detectedRegion);
    const regionDestinations = destinations.filter(d => d.regionId === detectedRegion).sort((a, b) => b.rating - a.rating);

    if (regionDestinations.length > 0) {
      return {
        type: 'destinations',
        text: language === 'id'
          ? `🌟 Destinasi wisata di ${regionInfo?.name}:\n\n${regionInfo?.description.id}`
          : `🌟 Tourist destinations in ${regionInfo?.name}:\n\n${regionInfo?.description.en}`,
        recommendations: regionDestinations,
        relatedLinks: [
          { label: language === 'id' ? 'Lihat Peta' : 'View Map', path: '/explore' },
          { label: language === 'id' ? 'Planner Perjalanan' : 'Travel Planner', path: '/planner' }
        ]
      };
    }
  }

  // ========== NATURE / ADVENTURE ==========
  if (containsAny(msg, ['alam', 'nature', 'gunung', 'mountain', 'danau', 'lake', 'pantai', 'beach', 'air terjun', 'waterfall', 'hiking', 'trekking', 'surfing', 'petualangan'])) {
    const category = containsAny(msg, ['gunung', 'mountain', 'hiking', 'trekking']) ? 'adventure' : 'nature';
    
    const filtered = detectedRegion
      ? destinations.filter(d => d.regionId === detectedRegion && (d.category === category || d.category === 'nature'))
      : destinations.filter(d => d.category === category || d.category === 'nature').sort((a, b) => b.rating - a.rating).slice(0, 8);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🌿 Sumatra Barat memiliki keindahan alam yang luar biasa! Berikut rekomendasi terbaik:'
        : '🌿 West Sumatra has extraordinary natural beauty! Here are my recommendations:',
      recommendations: filtered,
      relatedLinks: [
        { label: language === 'id' ? 'Semua Destinasi' : 'All Destinations', path: '/explore' }
      ]
    };
  }

  // ========== CULTURE ==========
  if (containsAny(msg, ['budaya', 'culture', 'sejarah', 'history', 'adat', 'minangkabau', 'museum', 'tradisional', 'heritage', 'warisan'])) {
    const cultureDestinations = detectedRegion
      ? destinations.filter(d => d.regionId === detectedRegion && d.category === 'culture')
      : destinations.filter(d => d.category === 'culture').sort((a, b) => b.rating - a.rating).slice(0, 8);

    return {
      type: 'destinations',
      text: language === 'id'
        ? '🏛️ Sumatra Barat kaya akan budaya Minangkabau yang unik! Berikut destinasi budaya terbaik:'
        : '🏛️ West Sumatra is rich with unique Minangkabau culture! Here are the best cultural destinations:',
      recommendations: cultureDestinations,
      relatedLinks: [
        { label: language === 'id' ? 'Destinasi Budaya' : 'Cultural Destinations', path: '/destinations' }
      ]
    };
  }

  // ========== TRIPS & ITINERARY ==========
  if (containsAny(msg, ['trip', 'paket', 'wisata', 'itinerary', 'jadwal', 'hari demi hari', 'package'])) {
    return {
      type: 'trips',
      text: language === 'id'
        ? '✈️ Berikut paket trip terbaik di Sumatra Barat. Atau gunakan Trip Planner untuk membuat itinerary personal!'
        : '✈️ Here are the best trip packages in West Sumatra. Or use Trip Planner to create your own!',
      recommendations: trips.slice(0, 6),
      relatedLinks: [
        { label: 'Trip Planner', path: '/planner' },
        { label: language === 'id' ? 'Semua Paket' : 'All Packages', path: '/trips' }
      ]
    };
  }

  // ========== EVENTS & FESTIVALS ==========
  if (containsAny(msg, ['event', 'festival', 'acara', 'tabuik', 'maulid', 'ramadan', 'tradisi', 'perayaan'])) {
    return {
      type: 'events',
      text: language === 'id'
        ? '🎉 Sumatra Barat memiliki banyak event budaya dan Islam yang menarik:'
        : '🎉 West Sumatra has many interesting cultural and Islamic events:',
      recommendations: events.slice(0, 6),
      relatedLinks: [
        { label: language === 'id' ? 'Semua Event' : 'All Events', path: '/events' }
      ]
    };
  }

  // ========== OUT OF SCOPE ==========
  const outOfScopeKeywords = ['program', 'python', 'website', 'coding', 'game', 'film', 'musik', 'olahraga', 'berita', 'politik', 'saham', 'crypto'];
  if (containsAny(msg, outOfScopeKeywords)) {
    return {
      type: 'text',
      text: language === 'id'
        ? `Maaf 😊 Saya fokus membantu wisata Sumatra Barat.\n\nSaya bisa bantu:\n📍 Destinasi  🍜 Kuliner  🏨 Hotel\n🕌 Masjid  🏛️ Budaya  📅 Trip\n\nAda perjalanan ke Sumatra Barat?`
        : `Sorry 😊 I focus on West Sumatra tourism.\n\nI can help with:\n📍 Destinations  🍜 Culinary  🏨 Hotels\n🕌 Mosques  🏛️ Culture  📅 Trips\n\nAny trip planned?`,
      relatedLinks: [
        { label: language === 'id' ? 'Destinasi' : 'Destinations', path: '/explore' }
      ]
    };
  }

  // ========== DEFAULT - Show top destinations ==========
  const topDestinations = destinations.sort((a, b) => b.rating - a.rating).slice(0, 8);

  return {
    type: 'destinations',
    text: language === 'id'
      ? `🌟 Sumatra Barat adalah surga wisata dengan alam indah, budaya Minangkabau, dan kuliner lezat!\n\nCoba tanya: "Ada apa di Bukittinggi?" atau "Hotel keluarga" atau "Rencanakan trip 3 hari"`
      : `🌟 West Sumatra is a tourism paradise with beautiful nature, Minangkabau culture, and delicious food!\n\nTry asking: "What's in Bukittinggi?" or "Family hotels" or "Plan a 3-day trip"`,
    recommendations: topDestinations,
    relatedLinks: [
      { label: language === 'id' ? 'Jelajahi' : 'Explore', path: '/explore' },
      { label: 'Trip Planner', path: '/planner' }
    ]
  };
};

/**
 * Enhance AI response using Groq API (async version with fallback to local logic)
 */
export const enhanceMessageWithGroq = async (
  message: string,
  language: 'id' | 'en' = 'id'
): Promise<AIResponse> => {
  // First get the local response (always works)
  const localResponse = processMessage(message, language);

  // Try to enhance with Groq if available
  try {
    const { groqAIService } = await import('./groqAIService');
    
    if (!groqAIService.isConfigured()) {
      console.info('Groq API not configured, using local response only.');
      return localResponse; // Return local response if Groq not configured
    }

    console.info('Calling Groq API for message:', message);
    const groqResponse = await groqAIService.sendMessage(message, language);
    
    if (groqResponse.isFromGroq && groqResponse.text) {
      console.info('Groq response received successfully.');
      return {
        ...localResponse,
        text: groqResponse.text,
        recommendations: localResponse.recommendations
      };
    }

    if (groqResponse.error) {
      console.warn('Groq API call failed:', groqResponse.error);
    }

    // For destination/hotel/etc queries, keep local response (more reliable)
    return localResponse;
  } catch (error) {
    console.warn('Groq enhancement failed, using local response:', error);
    return localResponse;
  }
};

export default processMessage;

