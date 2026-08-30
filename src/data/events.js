import imgAgamTradisiBalimau from '../assets/gambar/Event & Tradisi/Balimau.jpg';
import imgAgamMaulidManinjauRaya from '../assets/gambar/Event & Tradisi/Maulid Nabi Maninjau.jpg';
import imgPadpariamanMauluikGadang from '../assets/gambar/Event & Tradisi/Mauluik Gadang (Padang Pariaman).webp';
import imgPadpariamanHaulSyekhBurhanuddin from '../assets/gambar/Event & Tradisi/Maulid Nabi Maninjau.jpg';
import imgPariamanFestivalTabuik from '../assets/gambar/Event & Tradisi/Festival Tabuik.jpg';
import imgPadangParadeTauhid from '../assets/gambar/Event & Tradisi/Parade Tauhid (Padang).jpg';
import imgPadangPesantrenRamadan from '../assets/gambar/Event & Tradisi/Pesantren Ramadhan_.jpg';
import imgLocalKhatamQuran from '../assets/gambar/Event & Tradisi/Khatam Al Qur_an Nagari.jpg';
import imgLocalMalamang from '../assets/gambar/Event & Tradisi/Tradisi Malamang.webp';
import imgBukittinggiPacuJawi from '../assets/gambar/Event & Tradisi/Pacu Jawi.jpg';
import imgPayakumbuhPacuItiak from '../assets/gambar/Event & Tradisi/Pacu Itiak.jpg';
export const events = [
  // ==================== KABUPATEN AGAM ====================
  {
    id: 'agam-tradisi-balimau',
    name: { id: 'Tradisi Balimau', en: 'Balimau Tradition' },
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'cultural',
    description: {
      id: 'Tradisi mandi balimau adalah ritual menyucikan diri menjelang bulan Ramadan dengan menggunakan air yang dicampur jeruk nipis. Dilaksanakan di sungai-sungai dan danau di Kabupaten Agam.',
      en: 'Balimau bathing tradition is a purification ritual before Ramadan using water mixed with lime. Held at rivers and lakes in Agam Regency.'
    },
    image: imgAgamTradisiBalimau,
    date: { id: 'Menjelang Ramadan (setiap tahun)', en: 'Before Ramadan (annually)' },
    duration: { id: '1 hari', en: '1 day' },
    location: 'Danau Maninjau & sungai-sungai di Kabupaten Agam',
    tags: ['islamic', 'ramadan', 'tradition', 'ritual'],
    isIslamic: true,
    relatedDestinations: ['agam-danau-maninjau']
  },
  {
    id: 'agam-maulid-maninjau-raya',
    name: { id: 'Maulid Nabi / Maninjau Raya', en: 'Prophet\'s Birthday / Maninjau Raya' },
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'islamic',
    description: {
      id: 'Perayaan Maulid Nabi Muhammad SAW yang meriah di kawasan Danau Maninjau dengan pembacaan sholawat, ceramah, dan pawai budaya.',
      en: 'Grand celebration of Prophet Muhammad\'s birthday at Lake Maninjau area with salawat recitation, lectures, and cultural parade.'
    },
    image: imgAgamMaulidManinjauRaya,
    date: { id: '12 Rabiul Awal (setiap tahun)', en: '12 Rabi al-Awwal (annually)' },
    duration: { id: '3 hari', en: '3 days' },
    location: 'Kawasan Danau Maninjau, Kabupaten Agam',
    tags: ['islamic', 'maulid', 'celebration', 'parade'],
    isIslamic: true,
    relatedDestinations: ['agam-danau-maninjau']
  },

  // ==================== KABUPATEN PADANG PARIAMAN ====================
  {
    id: 'padpariaman-mauluik-gadang',
    name: { id: 'Mauluik Gadang', en: 'Mauluik Gadang' },
    region: 'Kabupaten Padang Pariaman',
    regionId: 'kabupaten-padang-pariaman',
    category: 'islamic',
    description: {
      id: 'Festival Mauluik Gadang adalah perayaan Maulid Nabi terbesar di Padang Pariaman. Diramaikan dengan pawai, lomba, dan kegiatan keislaman yang melibatkan ribuan warga.',
      en: 'Mauluik Gadang Festival is the largest Prophet\'s Birthday celebration in Padang Pariaman. Enlivened by parades, competitions, and Islamic activities involving thousands of residents.'
    },
    image: imgPadpariamanMauluikGadang,
    date: { id: 'Bulan Rabiul Awal (setiap tahun)', en: 'Month of Rabi al-Awwal (annually)' },
    duration: { id: '7 hari', en: '7 days' },
    location: 'Berbagai lokasi di Kabupaten Padang Pariaman',
    tags: ['islamic', 'maulid', 'festival', 'parade', 'large-scale'],
    isIslamic: true,
    relatedDestinations: ['padpariaman-air-terjun-nyarai']
  },
  {
    id: 'padpariaman-haul-syekh-burhanuddin',
    name: { id: 'Haul Syekh Burhanuddin Ulakan', en: 'Haul of Sheikh Burhanuddin Ulakan' },
    region: 'Kabupaten Padang Pariaman',
    regionId: 'kabupaten-padang-pariaman',
    category: 'islamic',
    description: {
      id: 'Haul tahunan yang memperingati wafatnya Syekh Burhanuddin, ulama besar penyebar Islam di Sumatera Barat. Ribuan peziarah dari seluruh Sumatera datang ke Ulakan.',
      en: 'Annual commemoration of the passing of Sheikh Burhanuddin, a great Islamic scholar who spread Islam in West Sumatra. Thousands of pilgrims from across Sumatra come to Ulakan.'
    },
    image: imgPadpariamanHaulSyekhBurhanuddin,
    date: { id: 'Bulan Safar (setiap tahun)', en: 'Month of Safar (annually)' },
    duration: { id: '3 hari', en: '3 days' },
    location: 'Ulakan, Kabupaten Padang Pariaman',
    tags: ['islamic', 'haul', 'pilgrimage', 'religious'],
    isIslamic: true
  },

  // ==================== KOTA PARIAMAN ====================
  {
    id: 'pariaman-festival-tabuik',
    name: { id: 'Festival Tabuik', en: 'Tabuik Festival' },
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    category: 'cultural',
    description: {
      id: 'Festival tahunan terbesar Kota Pariaman yang memperingati wafatnya cucu Nabi Muhammad (Husain bin Ali). Tabuik adalah replika perahu besar yang diarak ke laut. Tontonan budaya yang spektakuler.',
      en: 'Pariaman city\'s largest annual festival commemorating the martyrdom of the Prophet\'s grandson (Husain bin Ali). Tabuik is a large replica ship paraded to the sea. A spectacular cultural spectacle.'
    },
    image: imgPariamanFestivalTabuik,
    date: { id: '1-10 Muharram (setiap tahun)', en: '1-10 Muharram (annually)' },
    duration: { id: '10 hari', en: '10 days' },
    location: 'Pantai Gandoriah, Kota Pariaman',
    tags: ['festival', 'cultural', 'tabuik', 'iconic', 'parade'],
    isIslamic: true,
    relatedDestinations: ['pariaman-pantai-gandoriah']
  },

  // ==================== KOTA PADANG ====================
  {
    id: 'padang-parade-tauhid',
    name: { id: 'Parade Tauhid / Pawai Hijriah', en: 'Tauhid Parade / Hijri Procession' },
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'islamic',
    description: {
      id: 'Pawai akbar memperingati Tahun Baru Hijriah di Kota Padang. Ribuan peserta dari berbagai organisasi Islam berarak di jalan-jalan utama Kota Padang.',
      en: 'Grand parade commemorating the Islamic New Year in Padang City. Thousands of participants from various Islamic organizations march through the main streets of Padang.'
    },
    image: imgPadangParadeTauhid,
    date: { id: '1 Muharram (setiap tahun)', en: '1 Muharram (annually)' },
    duration: { id: '1 hari', en: '1 day' },
    location: 'Jalan-jalan utama Kota Padang',
    tags: ['islamic', 'new-year', 'parade', 'hijri'],
    isIslamic: true,
    relatedDestinations: ['padang-pantai-padang']
  },
  {
    id: 'padang-pesantren-ramadan',
    name: { id: 'Pesantren Ramadan', en: 'Ramadan Pesantren' },
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'islamic',
    description: {
      id: 'Program pendidikan Islam intensif selama Ramadan yang diselenggarakan di masjid-masjid dan sekolah. Kegiatan tadarus, ceramah, dan pembinaan umat.',
      en: 'Intensive Islamic education program during Ramadan held at mosques and schools. Quran recitation, lectures, and community development activities.'
    },
    image: imgPadangPesantrenRamadan,
    date: { id: 'Bulan Ramadan (setiap tahun)', en: 'Ramadan month (annually)' },
    duration: { id: '30 hari', en: '30 days' },
    location: 'Berbagai masjid dan sekolah di Kota Padang',
    tags: ['islamic', 'ramadan', 'education', 'community'],
    isIslamic: true
  },

  // ==================== LOCAL EVENTS ====================
  {
    id: 'local-khatam-quran',
    name: { id: 'Khatam Al-Qur\'an Nagari', en: 'Village Quran Completion' },
    region: 'Sumatera Barat',
    regionId: null,
    category: 'islamic',
    description: {
      id: 'Tradisi khatam Al-Qur\'an di setiap nagari yang dilaksanakan oleh anak-anak dan remaja. Dirayakan dengan kenduri dan kegiatan keislaman.',
      en: 'Quran completion tradition in every nagari (village) conducted by children and youth. Celebrated with feasts and Islamic activities.'
    },
    image: imgLocalKhatamQuran,
    date: { id: 'Sepanjang tahun (khususnya Ramadan)', en: 'Year-round (especially Ramadan)' },
    duration: { id: 'Bervariasi', en: 'Varies' },
    location: 'Nagari-nagari di Sumatera Barat',
    tags: ['islamic', 'quran', 'traditional', 'community'],
    isIslamic: true
  },
  {
    id: 'local-malamang',
    name: { id: 'Tradisi Malamang', en: 'Malamang Tradition' },
    region: 'Sumatera Barat',
    regionId: null,
    category: 'cultural',
    description: {
      id: 'Tradisi memasak lemang bersama menjelang Ramadan dan Idul Fitri. Kegiatan gotong royong memasak lemang dalam bambu di atas api.',
      en: 'Tradition of cooking lemang together before Ramadan and Eid al-Fitr. Communal cooking activity of lemang in bamboo over fire.'
    },
    image: imgLocalMalamang,
    date: { id: 'Menjelang Ramadan & Idul Fitri', en: 'Before Ramadan & Eid al-Fitr' },
    duration: { id: '1â€“2 hari', en: '1â€“2 days' },
    location: 'Nagari-nagari di Sumatera Barat',
    tags: ['cultural', 'food', 'tradition', 'communal'],
    isIslamic: false
  },

  // ==================== KOTA BUKITTINGGI ====================
  {
    id: 'bukittinggi-pacu-jawi',
    name: { id: 'Pacu Jawi', en: 'Pacu Jawi (Bull Race)' },
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    category: 'cultural',
    description: {
      id: 'Tradisi lomba sapi berlari di sawah berlumpur. Salah satu atraksi budaya paling ikonik Sumatera Barat yang dilaksanakan setelah musim panen.',
      en: 'Traditional bull racing in muddy rice fields. One of West Sumatra\'s most iconic cultural attractions held after harvest season.'
    },
    image: imgBukittinggiPacuJawi,
    date: { id: 'Setelah musim panen (Oktoberâ€“Desember)', en: 'After harvest season (Octoberâ€“December)' },
    duration: { id: 'Seharian', en: 'Full day' },
    location: 'Sawah-sawah di Kabupaten Tanah Datar',
    tags: ['cultural', 'traditional', 'sport', 'iconic'],
    isIslamic: false,
    relatedDestinations: ['tanahdatar-istano-pagaruyung']
  },
  {
    id: 'payakumbuh-pacu-itiak',
    name: { id: 'Pacu Itiak', en: 'Pacu Itiak (Duck Race)' },
    region: 'Kota Payakumbuh',
    regionId: 'kota-payakumbuh',
    category: 'cultural',
    description: {
      id: 'Tradisi lomba bebek terbang khas Payakumbuh. Bebek-bebek dilepas dari ketinggian dan pemilik yang bebeknya mendarat paling jauh adalah pemenangnya.',
      en: 'Unique flying duck racing tradition of Payakumbuh. Ducks are released from heights and the owner whose duck lands farthest is the winner.'
    },
    image: imgPayakumbuhPacuItiak,
    date: { id: 'Hari Raya Idul Fitri & Idul Adha', en: 'Eid al-Fitr & Eid al-Adha' },
    duration: { id: '1 hari', en: '1 day' },
    location: 'Lapangan di Payakumbuh',
    tags: ['cultural', 'unique', 'tradition', 'sport'],
    isIslamic: false,
    relatedDestinations: ['payakumbuh-ngalau-indah']
  }
];

export const getEventById = (id) => events.find(e => e.id === id);
export const getEventsByRegion = (regionId) => events.filter(e => e.regionId === regionId);
export const getIslamicEvents = () => events.filter(e => e.isIslamic);
export const getUpcomingEvents = () => events.slice(0, 6);
