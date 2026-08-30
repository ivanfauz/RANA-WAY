import imgPadangPantaiPadang from '../assets/gambar/Kota Padang/Pantai Padang.jpg';
import imgPadangGunungPadang from '../assets/gambar/Kab. Agam/Puncak Lawang.jpg';
import imgPadangPulauPasumpahan from '../assets/gambar/Kota Padang/Pulau Pasumpahan_.jpg';
import imgPadangPulauPagang from '../assets/gambar/Kota Padang/Pulau Pagang.webp';
import imgPadangJembatanSitiNurbaya from '../assets/gambar/Kota Padang/Jembatan Siti Nurbaya.jpg';
import imgPadangKotaTua from '../assets/gambar/Kota Padang/Kota Tua.jpg';
import imgBukittinggiJamGadang from '../assets/gambar/Kota Bukittinggi/Jam Gadang.jpg';
import imgBukittinggiFortDeKock from '../assets/gambar/Kota Bukittinggi/Fort de Kock.jpg';
import imgBukittinggiJanjang40 from '../assets/gambar/Kota Bukittinggi/Jam Gadang.jpg';
import imgBukittinggiNgaraiSianok from '../assets/gambar/Kota Bukittinggi/Ngarai Sianok.jpg';
import imgAgamDanauManinjau from '../assets/gambar/Kab. Agam/Danau Maninjau_.jpg';
import imgAgamPuncakLawang from '../assets/gambar/Kab. Agam/Puncak Lawang.jpg';
import imgAgamKelok44 from '../assets/gambar/Kab. Agam/Kelok 44.jpg';
import imgLimapuluhLembahHarau from '../assets/gambar/Kab. Limah Puluh Kota/Lembah Harau.jpg';
import imgLimapuluhKelok9 from '../assets/gambar/Kab. Limah Puluh Kota/Kelok 9.jpg';
import imgTanahdatarIstanoPagaruyung from '../assets/gambar/Kab. Tanah Datar/istano-basa-pagaruyung-keindahan-budaya-minangkabau.jpg';
import imgTanahdatarNagariPariangan from '../assets/gambar/Kab. Tanah Datar/Nagari Pariangan.jpg';
import imgTanahdatarDanauSingkarak from '../assets/gambar/Kab. Tanah Datar/Danau Singkarak.jpg';
import imgPesselatanKawasanMandeh from '../assets/gambar/Kab. Pesisir Selatan/Kawasan Mandeh.jpg';
import imgPesselatanPantaiCarocok from '../assets/gambar/Kab. Pesisir Selatan/Pantai Carocok.jpg';
import imgSolokKabDanauDiatasDibawah from '../assets/gambar/Kab. Solok/Danau Atas Danau Bawah.jpg';
import imgSolokKabKebunTeh from '../assets/gambar/Kab. Solok/Kebun Teh.jpg';
import imgMentawaiSurfingKatiet from '../assets/gambar/Kab. Kepulauan Mentawai/Surf Break Katiet (HTs).jpg';
import imgMentawaiDesaAdat from '../assets/gambar/Kab. Kepulauan Mentawai/Desa Adat Mentawai.jpg';
import imgSijunjungGeoparkSilokek from '../assets/gambar/Kab. Sijunjung/Geopark Silokek.jpg';
import imgPasamanbaratPantaiSasak from '../assets/gambar/Kab. Pasaman Barat/Pantai Sasak & Pohon Seribu.png';
import imgPasamanMuseumImamBonjol from '../assets/gambar/Kab. Pasaman/Museum Tuanku Imam Bonjol_.jpg';
import imgPasamanTuguKhatulistiwa from '../assets/gambar/Kab. Pasaman/Tugu Khatulistiwa Bonjol.jpg';
import imgSolselatanSeribuRumahGadang from '../assets/gambar/Kab. Solok Selatan/Seribu_Rumah_Gadang.jpg';
import imgSawahluntoMuseumKeretaApi from '../assets/gambar/Kota Sawahlunto/museum-kereta-api-sawahlunto.jpg';
import imgSawahluntoLubangTambang from '../assets/gambar/Kota Sawahlunto/Lubang_Tambang_Mbah_Soero.jpg';
import imgPadpariamanAirTerjunNyarai from '../assets/gambar/Kab. Padang Pariaman/air-terjun-nyarai.webp';
import imgPariamanPantaiGandoriah from '../assets/gambar/Kota Pariaman/Pantai Gandoriah_.jpg';
import imgPariamanPulauAngsoDuo from '../assets/gambar/Kota Pariaman/Pulau Angso Duo.jpg';
import imgPadpanjangPdikm from '../assets/gambar/Kota Padang panjang/PDKIM (Pusat Dokumentasi dan Informasi Kebudayaan Minangkabau).jpg';
import imgPayakumbuhNgalauIndah from '../assets/gambar/Kota Payakumbuh/Goa Ngalau Indah.jpeg';
import imgDharmasrayaDanauHijau from '../assets/gambar/Kab. Solok/Danau Hijau.webp';

export const destinations = [
  // ==================== KOTA PADANG ====================
  {
    id: 'padang-pantai-padang',
    name: 'Pantai Padang',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'nature',
    description: {
      id: 'Pantai ikonik Kota Padang dengan sunset yang memukau, deretan warung seafood, dan pemandangan Samudra Hindia yang luas. Tempat favorit warga dan wisatawan untuk menikmati sore hari.',
      en: 'Iconic beach of Padang city with stunning sunsets, rows of seafood stalls, and vast Indian Ocean views. A favorite spot for locals and tourists to enjoy the afternoon.'
    },
    image: imgPadangPantaiPadang,
    rating: 4.5,
    reviewCount: 234,
    tags: ['beach', 'sunset', 'seafood', 'family'],
    activities: ['Sunset watching', 'Seafood dining', 'Beach walking', 'Photography'],
    bestTime: { id: 'Sore hari (16.00–18.00)', en: 'Afternoon (4PM–6PM)' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.9631, lng: 100.3544 },
    muslimFriendly: true
  },
  {
    id: 'padang-gunung-padang',
    name: 'Gunung Padang',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'nature',
    description: {
      id: 'Kawasan hutan lindung di tengah kota Padang dengan jalur trekking dan pemandangan kota dari ketinggian. Cocok untuk pecinta hiking dan alam.',
      en: 'Protected forest area in the heart of Padang city with trekking trails and city views from above. Perfect for hiking enthusiasts and nature lovers.'
    },
    image: imgPadangGunungPadang,
    rating: 4.3,
    reviewCount: 89,
    tags: ['hiking', 'nature', 'city-view', 'trekking'],
    activities: ['Trekking', 'Birdwatching', 'Photography'],
    bestTime: { id: 'Pagi hari (07.00–10.00)', en: 'Morning (7AM–10AM)' },
    duration: { id: '3–4 jam', en: '3–4 hours' },
    price: { id: 'Rp 5.000', en: 'IDR 5,000' },
    coordinates: { lat: -0.9412, lng: 100.3756 },
    muslimFriendly: true
  },
  {
    id: 'padang-pulau-pasumpahan',
    name: 'Pulau Pasumpahan',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'nature',
    description: {
      id: 'Pulau kecil dengan pasir putih bersih, air jernih berwarna toska, dan terumbu karang yang indah untuk snorkeling.',
      en: 'Small island with clean white sand, clear turquoise water, and beautiful coral reefs for snorkeling.'
    },
    image: imgPadangPulauPasumpahan,
    rating: 4.7,
    reviewCount: 156,
    tags: ['island', 'beach', 'snorkeling', 'diving'],
    activities: ['Snorkeling', 'Swimming', 'Island hopping', 'Photography'],
    bestTime: { id: 'Pagi hingga siang (08.00–14.00)', en: 'Morning to noon (8AM–2PM)' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 50.000–150.000', en: 'IDR 50,000–150,000' },
    coordinates: { lat: -0.9742, lng: 100.2831 },
    muslimFriendly: true
  },
  {
    id: 'padang-pulau-pagang',
    name: 'Pulau Pagang',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'nature',
    description: {
      id: 'Pulau eksotis dekat Padang dengan pantai berpasir putih, perairan jernih, dan keindahan bawah laut yang memukau.',
      en: 'Exotic island near Padang with white sandy beaches, clear waters, and stunning underwater beauty.'
    },
    image: imgPadangPulauPagang,
    rating: 4.6,
    reviewCount: 112,
    tags: ['island', 'beach', 'snorkeling', 'swimming'],
    activities: ['Snorkeling', 'Diving', 'Beach relaxation', 'Island hopping'],
    bestTime: { id: 'Pagi hingga siang', en: 'Morning to noon' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 75.000–200.000', en: 'IDR 75,000–200,000' },
    coordinates: { lat: -0.9891, lng: 100.2654 },
    muslimFriendly: true
  },
  {
    id: 'padang-jembatan-siti-nurbaya',
    name: 'Jembatan Siti Nurbaya',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'culture',
    description: {
      id: 'Jembatan ikonik yang terinspirasi novel Siti Nurbaya karya Marah Rusli. Menjadi landmark Kota Padang dengan pemandangan Batang Arau yang indah terutama saat malam.',
      en: 'Iconic bridge inspired by the novel Siti Nurbaya by Marah Rusli. A Padang landmark with beautiful Batang Arau river views, especially at night.'
    },
    image: imgPadangJembatanSitiNurbaya,
    rating: 4.4,
    reviewCount: 198,
    tags: ['landmark', 'culture', 'heritage', 'photography'],
    activities: ['Photography', 'Night strolling', 'Cultural exploration'],
    bestTime: { id: 'Malam hari (19.00–22.00)', en: 'Evening (7PM–10PM)' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.9567, lng: 100.3578 },
    muslimFriendly: true
  },
  {
    id: 'padang-kota-tua',
    name: 'Kota Tua Padang',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'culture',
    description: {
      id: 'Kawasan bersejarah Kota Padang dengan arsitektur kolonial, gudang-gudang tua, dan warisan budaya perdagangan rempah masa lalu.',
      en: 'Historic area of Padang with colonial architecture, old warehouses, and cultural heritage of past spice trade.'
    },
    image: imgPadangKotaTua,
    rating: 4.2,
    reviewCount: 87,
    tags: ['heritage', 'colonial', 'history', 'culture'],
    activities: ['Heritage walk', 'Photography', 'History exploration'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.9481, lng: 100.3623 },
    muslimFriendly: true
  },

  // ==================== KOTA BUKITTINGGI ====================
  {
    id: 'bukittinggi-jam-gadang',
    name: 'Jam Gadang',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    category: 'culture',
    description: {
      id: 'Ikon Sumatera Barat. Menara jam bersejarah di jantung Kota Bukittinggi dengan arsitektur Minangkabau yang megah. Dibangun tahun 1926 oleh Ratu Belanda.',
      en: 'Icon of West Sumatra. Historic clock tower in the heart of Bukittinggi with magnificent Minangkabau architecture. Built in 1926 by the Dutch Queen.'
    },
    image: imgBukittinggiJamGadang,
    rating: 4.8,
    reviewCount: 456,
    tags: ['landmark', 'history', 'architecture', 'iconic'],
    activities: ['Photography', 'Cultural exploration', 'Shopping nearby'],
    bestTime: { id: 'Pagi atau sore hari', en: 'Morning or afternoon' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.3046, lng: 100.3699 },
    muslimFriendly: true
  },
  {
    id: 'bukittinggi-fort-de-kock',
    name: 'Fort de Kock & Taman Marga Satwa',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    category: 'culture',
    description: {
      id: 'Benteng peninggalan Belanda yang berdiri di atas Bukit Jirek. Terhubung dengan Taman Margasatwa dan Budaya Kinantan melalui jembatan layang bersejarah.',
      en: 'Dutch colonial fort standing on Jirek Hill. Connected to Kinantan Wildlife and Cultural Park through a historic sky bridge.'
    },
    image: imgBukittinggiFortDeKock,
    rating: 4.3,
    reviewCount: 178,
    tags: ['fort', 'colonial', 'history', 'zoo', 'family'],
    activities: ['History exploration', 'Zoo visit', 'Photography'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Rp 20.000', en: 'IDR 20,000' },
    coordinates: { lat: -0.3061, lng: 100.3714 },
    muslimFriendly: true
  },
  {
    id: 'bukittinggi-janjang-40',
    name: 'Janjang 40',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    category: 'culture',
    description: {
      id: 'Tangga bersejarah dengan 40 anak tangga yang menghubungkan kawasan Pasar Bawah dengan Pasar Atas. Bagian dari heritage kota Bukittinggi.',
      en: 'Historic staircase with 40 steps connecting the Lower Market and Upper Market area. Part of Bukittinggi city heritage.'
    },
    image: imgBukittinggiJanjang40,
    rating: 4.1,
    reviewCount: 67,
    tags: ['heritage', 'history', 'walking', 'culture'],
    activities: ['Walking', 'Photography', 'Cultural exploration'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '30–60 menit', en: '30–60 minutes' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.3052, lng: 100.3702 },
    muslimFriendly: true
  },
  {
    id: 'bukittinggi-ngarai-sianok',
    name: 'Ngarai Sianok',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    category: 'nature',
    description: {
      id: 'Lembah ngarai yang spektakuler dengan kedalaman 100 meter, membelah Kota Bukittinggi. Pemandangan hijau yang memukau dengan sungai di dasarnya.',
      en: 'Spectacular canyon valley 100 meters deep, splitting Bukittinggi city. Stunning green scenery with a river at its base.'
    },
    image: imgBukittinggiNgaraiSianok,
    rating: 4.9,
    reviewCount: 389,
    tags: ['canyon', 'nature', 'scenic', 'trekking'],
    activities: ['Trekking', 'Photography', 'Nature watching', 'Off-road'],
    bestTime: { id: 'Pagi hari (07.00–10.00)', en: 'Morning (7AM–10AM)' },
    duration: { id: '2–4 jam', en: '2–4 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -0.2986, lng: 100.3631 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN AGAM ====================
  {
    id: 'agam-danau-maninjau',
    name: 'Danau Maninjau',
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'nature',
    description: {
      id: 'Danau vulkanik yang terbentuk dari letusan gunung berapi purba. Dikelilingi perbukitan hijau dengan udara sejuk dan pemandangan yang luar biasa indah.',
      en: 'Volcanic lake formed from ancient volcanic eruptions. Surrounded by green hills with cool air and extraordinarily beautiful views.'
    },
    image: imgAgamDanauManinjau,
    rating: 4.8,
    reviewCount: 312,
    tags: ['lake', 'volcano', 'nature', 'scenic', 'photography'],
    activities: ['Lake viewing', 'Cycling', 'Photography', 'Fishing'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -0.3167, lng: 100.1725 },
    muslimFriendly: true
  },
  {
    id: 'agam-puncak-lawang',
    name: 'Puncak Lawang',
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'nature',
    description: {
      id: 'Puncak tertinggi di tepian Danau Maninjau. Tempat terbaik untuk paralayang dan menikmati panorama Danau Maninjau dari ketinggian.',
      en: 'Highest peak on the edge of Lake Maninjau. Best place for paragliding and enjoying panoramic views of Lake Maninjau from above.'
    },
    image: imgAgamPuncakLawang,
    rating: 4.7,
    reviewCount: 198,
    tags: ['paragliding', 'viewpoint', 'adventure', 'lake-view'],
    activities: ['Paragliding', 'Photography', 'Hiking', 'Lake viewing'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–4 jam', en: '2–4 hours' },
    price: { id: 'Rp 15.000', en: 'IDR 15,000' },
    coordinates: { lat: -0.2872, lng: 100.1628 },
    muslimFriendly: true
  },
  {
    id: 'agam-kelok-44',
    name: 'Kelok 44',
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'nature',
    description: {
      id: 'Jalan berkelok dengan 44 tikungan yang menurun dari Puncak Lawang menuju Danau Maninjau. Salah satu jalan paling indah dan menantang di Indonesia.',
      en: 'Winding road with 44 bends descending from Puncak Lawang to Lake Maninjau. One of Indonesia\'s most beautiful and challenging roads.'
    },
    image: imgAgamKelok44,
    rating: 4.6,
    reviewCount: 145,
    tags: ['scenic-road', 'photography', 'driving', 'adventure'],
    activities: ['Scenic drive', 'Photography', 'Cycling'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.3000, lng: 100.1900 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN LIMA PULUH KOTA ====================
  {
    id: 'limapuluh-lembah-harau',
    name: 'Lembah Harau',
    region: 'Kabupaten Lima Puluh Kota',
    regionId: 'kabupaten-lima-puluh-kota',
    category: 'nature',
    description: {
      id: 'Lembah dengan tebing-tebing granit setinggi 100–150 meter yang memukau, air terjun yang indah, dan hamparan sawah yang menakjubkan. Disebut sebagai Yosemite-nya Indonesia.',
      en: 'Valley with stunning 100–150 meter granite cliffs, beautiful waterfalls, and amazing rice field views. Called the Yosemite of Indonesia.'
    },
    image: imgLimapuluhLembahHarau,
    rating: 4.9,
    reviewCount: 421,
    tags: ['valley', 'cliff', 'waterfall', 'camping', 'iconic'],
    activities: ['Rock climbing', 'Camping', 'Photography', 'Trekking', 'Swimming'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 15.000', en: 'IDR 15,000' },
    coordinates: { lat: -0.1317, lng: 100.6756 },
    muslimFriendly: true
  },
  {
    id: 'limapuluh-kelok-9',
    name: 'Kelok 9',
    region: 'Kabupaten Lima Puluh Kota',
    regionId: 'kabupaten-lima-puluh-kota',
    category: 'nature',
    description: {
      id: 'Keajaiban teknik modern — jembatan layang berliku di atas lembah hijau yang menghubungkan Sumatera Barat dengan Riau. Spot foto ikonik Sumatera Barat.',
      en: 'Modern engineering marvel — a winding flyover bridge above a green valley connecting West Sumatra and Riau. Iconic photo spot of West Sumatra.'
    },
    image: imgLimapuluhKelok9,
    rating: 4.7,
    reviewCount: 267,
    tags: ['bridge', 'scenic', 'engineering', 'photography', 'iconic'],
    activities: ['Photography', 'Scenic drive', 'Viewpoint'],
    bestTime: { id: 'Pagi atau sore', en: 'Morning or afternoon' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.0344, lng: 100.7111 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN TANAH DATAR ====================
  {
    id: 'tanahdatar-istano-pagaruyung',
    name: 'Istano Basa Pagaruyung',
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    category: 'culture',
    description: {
      id: 'Istana kerajaan Minangkabau yang megah dengan arsitektur Rumah Gadang bertingkat tiga. Pusat kebudayaan Minangkabau dan simbol kejayaan Kerajaan Pagaruyung.',
      en: 'Magnificent Minangkabau royal palace with three-story Rumah Gadang architecture. Center of Minangkabau culture and symbol of the Pagaruyung Kingdom\'s glory.'
    },
    image: imgTanahdatarIstanoPagaruyung,
    rating: 4.8,
    reviewCount: 367,
    tags: ['palace', 'culture', 'heritage', 'minangkabau', 'iconic'],
    activities: ['Cultural tour', 'Photography', 'Traditional costume try-on', 'Museum visit'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Rp 15.000', en: 'IDR 15,000' },
    coordinates: { lat: -0.4583, lng: 100.5769 },
    muslimFriendly: true
  },
  {
    id: 'tanahdatar-nagari-pariangan',
    name: 'Nagari Pariangan',
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    category: 'culture',
    description: {
      id: 'Desa terindah di dunia versi Budget Travel Magazine. Desa adat Minangkabau tertua di kaki Gunung Marapi dengan rumah gadang berjejer dan sawah bertingkat.',
      en: 'One of the most beautiful villages in the world per Budget Travel Magazine. Oldest Minangkabau traditional village at the foot of Mount Marapi with rows of rumah gadang and terraced rice fields.'
    },
    image: imgTanahdatarNagariPariangan,
    rating: 4.7,
    reviewCount: 189,
    tags: ['village', 'culture', 'heritage', 'minangkabau', 'scenic'],
    activities: ['Cultural tour', 'Photography', 'Walking tour', 'Traditional experience'],
    bestTime: { id: 'Pagi atau sore', en: 'Morning or afternoon' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.5089, lng: 100.5656 },
    muslimFriendly: true
  },
  {
    id: 'tanahdatar-danau-singkarak',
    name: 'Danau Singkarak',
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    category: 'nature',
    description: {
      id: 'Danau tektonik terbesar di Sumatera Barat dengan keindahan alam yang memukau. Habitat ikan bilih yang hanya ada di danau ini.',
      en: 'Largest tectonic lake in West Sumatra with stunning natural beauty. Habitat of bilih fish found only in this lake.'
    },
    image: imgTanahdatarDanauSingkarak,
    rating: 4.6,
    reviewCount: 234,
    tags: ['lake', 'nature', 'cycling', 'fishing', 'scenic'],
    activities: ['Cycling', 'Fishing', 'Lake viewing', 'Swimming', 'Photography'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -0.6167, lng: 100.5667 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN PESISIR SELATAN ====================
  {
    id: 'pesselatan-kawasan-mandeh',
    name: 'Kawasan Mandeh',
    region: 'Kabupaten Pesisir Selatan',
    regionId: 'kabupaten-pesisir-selatan',
    category: 'nature',
    description: {
      id: 'Surga tersembunyi di selatan Padang — teluk dengan pulau-pulau kecil, air jernih, terumbu karang cantik. Dijuluki "Raja Ampat"-nya Sumatera Barat.',
      en: 'Hidden paradise south of Padang — bay with small islands, clear water, beautiful coral reefs. Called the "Raja Ampat" of West Sumatra.'
    },
    image: imgPesselatanKawasanMandeh,
    rating: 4.9,
    reviewCount: 298,
    tags: ['bay', 'island', 'snorkeling', 'diving', 'iconic'],
    activities: ['Island hopping', 'Snorkeling', 'Diving', 'Kayaking', 'Photography'],
    bestTime: { id: 'April–Oktober', en: 'April–October' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 50.000–300.000', en: 'IDR 50,000–300,000' },
    coordinates: { lat: -1.4167, lng: 100.4167 },
    muslimFriendly: true
  },
  {
    id: 'pesselatan-pantai-carocok',
    name: 'Pantai Carocok Painan',
    region: 'Kabupaten Pesisir Selatan',
    regionId: 'kabupaten-pesisir-selatan',
    category: 'nature',
    description: {
      id: 'Pantai cantik di Painan dengan pasir putih, ombak yang tenang, dan pemandangan pulau-pulau kecil. Titik awal menuju Kawasan Mandeh.',
      en: 'Beautiful beach in Painan with white sand, gentle waves, and views of small islands. Starting point to the Mandeh Area.'
    },
    image: imgPesselatanPantaiCarocok,
    rating: 4.5,
    reviewCount: 167,
    tags: ['beach', 'family', 'swimming', 'scenic'],
    activities: ['Swimming', 'Beach walking', 'Photography', 'Snorkeling'],
    bestTime: { id: 'Pagi hingga siang', en: 'Morning to noon' },
    duration: { id: '2–4 jam', en: '2–4 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -1.3478, lng: 100.5694 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN SOLOK ====================
  {
    id: 'solok-kab-danau-diatas-dibawah',
    name: 'Danau Diatas & Danau Dibawah',
    region: 'Kabupaten Solok',
    regionId: 'kabupaten-solok',
    category: 'nature',
    description: {
      id: 'Dua danau kembar yang unik — Danau Diatas dan Danau Dibawah — terletak berdampingan di Alahan Panjang. Keduanya dikelilingi kebun teh yang hijau.',
      en: 'Unique twin lakes — Lake Above and Lake Below — located side by side in Alahan Panjang. Both surrounded by lush green tea gardens.'
    },
    image: imgSolokKabDanauDiatasDibawah,
    rating: 4.7,
    reviewCount: 189,
    tags: ['twin-lake', 'tea-garden', 'scenic', 'nature'],
    activities: ['Lake viewing', 'Tea garden walk', 'Photography', 'Camping'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -1.0756, lng: 100.7028 },
    muslimFriendly: true
  },
  {
    id: 'solok-kab-kebun-teh',
    name: 'Kebun Teh Alahan Panjang',
    region: 'Kabupaten Solok',
    regionId: 'kabupaten-solok',
    category: 'nature',
    description: {
      id: 'Hamparan kebun teh hijau di ketinggian 1.400 mdpl dengan udara sejuk dan pemandangan yang spektakuler. Penghasil teh berkualitas tinggi.',
      en: 'Vast green tea garden at 1,400 meters altitude with cool air and spectacular views. Producer of high-quality tea.'
    },
    image: imgSolokKabKebunTeh,
    rating: 4.6,
    reviewCount: 145,
    tags: ['tea-garden', 'agro', 'scenic', 'cool', 'highland'],
    activities: ['Tea garden walk', 'Photography', 'Tea tasting', 'Cycling'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -1.0900, lng: 100.7100 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN KEPULAUAN MENTAWAI ====================
  {
    id: 'mentawai-surfing-katiet',
    name: 'Surf Break Katiet (HTs)',
    region: 'Kabupaten Kepulauan Mentawai',
    regionId: 'kabupaten-kepulauan-mentawai',
    category: 'adventure',
    description: {
      id: 'Salah satu ombak terbaik di dunia. HTs (Hollow Trees) di Katiet adalah surga para peselancar profesional dengan ombak barrel yang sempurna.',
      en: 'One of the best waves in the world. HTs (Hollow Trees) at Katiet is a paradise for professional surfers with perfect barrel waves.'
    },
    image: imgMentawaiSurfingKatiet,
    rating: 4.9,
    reviewCount: 234,
    tags: ['surfing', 'world-class', 'adventure', 'beach', 'diving'],
    activities: ['Surfing', 'Diving', 'Snorkeling', 'Photography'],
    bestTime: { id: 'Mei–Oktober', en: 'May–October' },
    duration: { id: '3–7 hari', en: '3–7 days' },
    price: { id: 'Rp 500.000–2.000.000', en: 'IDR 500,000–2,000,000' },
    coordinates: { lat: -1.8500, lng: 99.4167 },
    muslimFriendly: false
  },
  {
    id: 'mentawai-desa-adat',
    name: 'Desa Adat Mentawai',
    region: 'Kabupaten Kepulauan Mentawai',
    regionId: 'kabupaten-kepulauan-mentawai',
    category: 'culture',
    description: {
      id: 'Pengalaman unik mengunjungi komunitas adat Mentawai yang masih menjaga tradisi leluhur — tato tradisional, ritual Sikerei, dan kehidupan di hutan.',
      en: 'Unique experience visiting Mentawai indigenous communities who still maintain ancestral traditions — traditional tattoos, Sikerei rituals, and forest life.'
    },
    image: imgMentawaiDesaAdat,
    rating: 4.7,
    reviewCount: 89,
    tags: ['indigenous', 'culture', 'experience', 'authentic'],
    activities: ['Cultural immersion', 'Traditional ceremony watching', 'Forest trekking'],
    bestTime: { id: 'Sepanjang tahun', en: 'Year-round' },
    duration: { id: '2–3 hari', en: '2–3 days' },
    price: { id: 'Rp 300.000–1.000.000', en: 'IDR 300,000–1,000,000' },
    coordinates: { lat: -1.5500, lng: 99.3500 },
    muslimFriendly: false
  },

  // ==================== KABUPATEN SIJUNJUNG ====================
  {
    id: 'sijunjung-geopark-silokek',
    name: 'Geopark Silokek',
    region: 'Kabupaten Sijunjung',
    regionId: 'kabupaten-sijunjung',
    category: 'nature',
    description: {
      id: 'Kawasan geopark dengan keindahan alam karst, gua-gua bersejarah, dan Sungai Batang Kuantan yang cocok untuk rafting.',
      en: 'Geopark area with karst natural beauty, historic caves, and Batang Kuantan River suitable for rafting.'
    },
    image: imgSijunjungGeoparkSilokek,
    rating: 4.5,
    reviewCount: 112,
    tags: ['geopark', 'karst', 'cave', 'rafting', 'nature'],
    activities: ['Cave exploration', 'Rafting', 'Trekking', 'Photography'],
    bestTime: { id: 'Mei–September', en: 'May–September' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 20.000', en: 'IDR 20,000' },
    coordinates: { lat: -0.6890, lng: 100.9680 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN PASAMAN BARAT ====================
  {
    id: 'pasamanbarat-pantai-sasak',
    name: 'Pantai Sasak & Pohon Seribu',
    region: 'Kabupaten Pasaman Barat',
    regionId: 'kabupaten-pasaman-barat',
    category: 'nature',
    description: {
      id: 'Pantai eksotis dengan hutan pohon cemara pantai yang dijuluki "Pohon Seribu". Pemandangan yang unik dan instagrammable dengan perpaduan pantai dan hutan.',
      en: 'Exotic beach with a forest of casuarina trees dubbed "Thousand Trees". Unique and Instagrammable scenery with a blend of beach and forest.'
    },
    image: imgPasamanbaratPantaiSasak,
    rating: 4.6,
    reviewCount: 134,
    tags: ['beach', 'forest', 'photography', 'unique', 'sunset'],
    activities: ['Photography', 'Beach walking', 'Sunset watching', 'Camping'],
    bestTime: { id: 'Sore hari', en: 'Afternoon' },
    duration: { id: '2–4 jam', en: '2–4 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: 0.0806, lng: 99.8667 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN PASAMAN ====================
  {
    id: 'pasaman-museum-imam-bonjol',
    name: 'Museum Tuanku Imam Bonjol',
    region: 'Kabupaten Pasaman',
    regionId: 'kabupaten-pasaman',
    category: 'culture',
    description: {
      id: 'Museum yang mendedikasikan diri pada sejarah perjuangan Tuanku Imam Bonjol, Pahlawan Nasional Indonesia dari Sumatera Barat.',
      en: 'Museum dedicated to the history of Tuanku Imam Bonjol\'s struggle, National Hero of Indonesia from West Sumatra.'
    },
    image: imgPasamanMuseumImamBonjol,
    rating: 4.3,
    reviewCount: 78,
    tags: ['museum', 'history', 'national-hero', 'culture'],
    activities: ['Museum visit', 'History exploration', 'Photography'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: 0.4500, lng: 100.0500 },
    muslimFriendly: true
  },
  {
    id: 'pasaman-tugu-khatulistiwa',
    name: 'Tugu Khatulistiwa Bonjol',
    region: 'Kabupaten Pasaman',
    regionId: 'kabupaten-pasaman',
    category: 'culture',
    description: {
      id: 'Monumen yang menandai garis khatulistiwa di Bonjol. Fenomena unik — matahari berada tepat di atas kepala dua kali setahun.',
      en: 'Monument marking the equatorial line in Bonjol. Unique phenomenon — the sun is directly overhead twice a year.'
    },
    image: imgPasamanTuguKhatulistiwa,
    rating: 4.2,
    reviewCount: 56,
    tags: ['equator', 'monument', 'unique', 'science', 'culture'],
    activities: ['Monument visit', 'Photography', 'Educational tour'],
    bestTime: { id: 'Siang hari', en: 'Midday' },
    duration: { id: '1 jam', en: '1 hour' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: 0.0000, lng: 100.0000 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN SOLOK SELATAN ====================
  {
    id: 'solselatan-seribu-rumah-gadang',
    name: 'Kawasan Seribu Rumah Gadang',
    region: 'Kabupaten Solok Selatan',
    regionId: 'kabupaten-solok-selatan',
    category: 'culture',
    description: {
      id: 'Kawasan dengan ratusan Rumah Gadang berjejer — destinasi budaya Minangkabau terlengkap. Setiap rumah memiliki keunikan arsitektur dan cerita sejarah.',
      en: 'Area with hundreds of Rumah Gadang in a row — the most complete Minangkabau cultural destination. Each house has unique architecture and historical stories.'
    },
    image: imgSolselatanSeribuRumahGadang,
    rating: 4.8,
    reviewCount: 178,
    tags: ['rumah-gadang', 'culture', 'heritage', 'minangkabau', 'iconic'],
    activities: ['Cultural tour', 'Photography', 'Traditional home visit', 'Homestay'],
    bestTime: { id: 'Pagi atau sore', en: 'Morning or afternoon' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 15.000', en: 'IDR 15,000' },
    coordinates: { lat: -1.4936, lng: 101.3908 },
    muslimFriendly: true
  },

  // ==================== KOTA SAWAHLUNTO ====================
  {
    id: 'sawahlunto-museum-kereta-api',
    name: 'Museum Kereta Api Sawahlunto',
    region: 'Kota Sawahlunto',
    regionId: 'kota-sawahlunto',
    category: 'culture',
    description: {
      id: 'Museum kereta api bersejarah yang menceritakan kejayaan tambang batu bara Sawahlunto. Koleksi lokomotif uap kuno dan sejarah perkeretaapian Hindia Belanda.',
      en: 'Historic railway museum telling the glory of Sawahlunto coal mining. Collection of antique steam locomotives and Dutch East Indies railway history.'
    },
    image: imgSawahluntoMuseumKeretaApi,
    rating: 4.5,
    reviewCount: 134,
    tags: ['museum', 'railway', 'history', 'colonial', 'family'],
    activities: ['Museum visit', 'History exploration', 'Photography', 'Train ride'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Rp 15.000', en: 'IDR 15,000' },
    coordinates: { lat: -0.6818, lng: 100.7770 },
    muslimFriendly: true
  },
  {
    id: 'sawahlunto-lubang-tambang',
    name: 'Lubang Tambang Mbah Soero',
    region: 'Kota Sawahlunto',
    regionId: 'kota-sawahlunto',
    category: 'culture',
    description: {
      id: 'Terowongan tambang batu bara bersejarah yang pernah dikerjakan oleh pekerja paksa (orang rantai) pada era kolonial Belanda. Warisan UNESCO.',
      en: 'Historic coal mine tunnel once worked by forced laborers (chained people) during Dutch colonial era. UNESCO heritage.'
    },
    image: imgSawahluntoLubangTambang,
    rating: 4.6,
    reviewCount: 156,
    tags: ['mine', 'history', 'colonial', 'heritage', 'UNESCO'],
    activities: ['Mine tour', 'History exploration', 'Photography'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Rp 20.000', en: 'IDR 20,000' },
    coordinates: { lat: -0.6800, lng: 100.7780 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN PADANG PARIAMAN ====================
  {
    id: 'padpariaman-air-terjun-nyarai',
    name: 'Air Terjun Nyarai',
    region: 'Kabupaten Padang Pariaman',
    regionId: 'kabupaten-padang-pariaman',
    category: 'nature',
    description: {
      id: 'Air terjun tersembunyi di dalam hutan tropis Lubuk Alung. Perjalanan trekking 2 jam melalui hutan dengan sungai-sungai jernih sebelum mencapai air terjun yang memukau.',
      en: 'Hidden waterfall in the tropical forest of Lubuk Alung. 2-hour trekking through forest with clear streams before reaching the stunning waterfall.'
    },
    image: imgPadpariamanAirTerjunNyarai,
    rating: 4.8,
    reviewCount: 213,
    tags: ['waterfall', 'trekking', 'jungle', 'hidden-gem', 'nature'],
    activities: ['Jungle trekking', 'Swimming', 'Photography', 'Nature exploration'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 20.000', en: 'IDR 20,000' },
    coordinates: { lat: -0.4500, lng: 100.0500 },
    muslimFriendly: true
  },

  // ==================== KOTA PARIAMAN ====================
  {
    id: 'pariaman-pantai-gandoriah',
    name: 'Pantai Gandoriah',
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    category: 'nature',
    description: {
      id: 'Pantai utama Kota Pariaman dengan pasir hitam khas, ombak yang tenang, dan pemandangan pulau-pulau kecil di kejauhan. Venue utama Festival Tabuik.',
      en: 'Main beach of Pariaman city with distinctive black sand, gentle waves, and views of small islands in the distance. Main venue for the Tabuik Festival.'
    },
    image: imgPariamanPantaiGandoriah,
    rating: 4.4,
    reviewCount: 178,
    tags: ['beach', 'festival', 'family', 'sunset'],
    activities: ['Beach walking', 'Swimming', 'Photography', 'Festival watching'],
    bestTime: { id: 'Sore hari', en: 'Afternoon' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Gratis', en: 'Free' },
    coordinates: { lat: -0.6276, lng: 100.1177 },
    muslimFriendly: true
  },
  {
    id: 'pariaman-pulau-angso-duo',
    name: 'Pulau Angso Duo',
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    category: 'nature',
    description: {
      id: 'Sepasang pulau kecil di lepas pantai Pariaman dengan pantai berpasir putih dan air jernih. Cocok untuk snorkeling dan bersantai.',
      en: 'A pair of small islands off the coast of Pariaman with white sandy beaches and clear water. Perfect for snorkeling and relaxation.'
    },
    image: imgPariamanPulauAngsoDuo,
    rating: 4.5,
    reviewCount: 134,
    tags: ['island', 'beach', 'snorkeling', 'family'],
    activities: ['Snorkeling', 'Swimming', 'Beach relaxation', 'Photography'],
    bestTime: { id: 'Pagi hingga siang', en: 'Morning to noon' },
    duration: { id: 'Seharian', en: 'Full day' },
    price: { id: 'Rp 50.000–100.000', en: 'IDR 50,000–100,000' },
    coordinates: { lat: -0.6200, lng: 100.0900 },
    muslimFriendly: true
  },

  // ==================== KOTA PADANG PANJANG ====================
  {
    id: 'padpanjang-pdikm',
    name: 'PDIKM (Pusat Dokumentasi & Informasi Kebudayaan Minangkabau)',
    region: 'Kota Padang Panjang',
    regionId: 'kota-padang-panjang',
    category: 'culture',
    description: {
      id: 'Pusat dokumentasi budaya Minangkabau terlengkap dengan koleksi manuskrip, foto bersejarah, dan artefak budaya. Surga bagi peneliti dan pecinta budaya.',
      en: 'Most complete Minangkabau cultural documentation center with manuscript collections, historical photos, and cultural artifacts. Paradise for researchers and culture enthusiasts.'
    },
    image: imgPadpanjangPdikm,
    rating: 4.5,
    reviewCount: 89,
    tags: ['museum', 'culture', 'heritage', 'minangkabau', 'library'],
    activities: ['Museum visit', 'Research', 'Photography', 'Cultural learning'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–3 jam', en: '2–3 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -0.4600, lng: 100.4108 },
    muslimFriendly: true
  },

  // ==================== KOTA PAYAKUMBUH ====================
  {
    id: 'payakumbuh-ngalau-indah',
    name: 'Ngalau Indah',
    region: 'Kota Payakumbuh',
    regionId: 'kota-payakumbuh',
    category: 'nature',
    description: {
      id: 'Gua stalaktit dan stalagmit yang menakjubkan dengan formasi batu kapur yang unik. Ekosistem gua yang kaya dengan kelelawar dan fauna khas.',
      en: 'Amazing stalactite and stalagmite cave with unique limestone formations. Rich cave ecosystem with bats and distinctive fauna.'
    },
    image: imgPayakumbuhNgalauIndah,
    rating: 4.4,
    reviewCount: 112,
    tags: ['cave', 'stalactite', 'nature', 'adventure'],
    activities: ['Cave exploration', 'Photography', 'Nature watching'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '1–2 jam', en: '1–2 hours' },
    price: { id: 'Rp 15.000', en: 'IDR 15,000' },
    coordinates: { lat: -0.2269, lng: 100.6341 },
    muslimFriendly: true
  },

  // ==================== KABUPATEN DHARMASRAYA ====================
  {
    id: 'dharmasraya-danau-hijau',
    name: 'Danau Hijau',
    region: 'Kabupaten Dharmasraya',
    regionId: 'kabupaten-dharmasraya',
    category: 'nature',
    description: {
      id: 'Danau dengan air berwarna hijau toska yang eksotis di kawasan timur Sumatera Barat. Dikelilingi hutan yang masih asri.',
      en: 'Lake with exotic turquoise green water in the eastern area of West Sumatra. Surrounded by pristine forest.'
    },
    image: imgDharmasrayaDanauHijau,
    rating: 4.5,
    reviewCount: 67,
    tags: ['lake', 'green-water', 'nature', 'hidden-gem'],
    activities: ['Lake viewing', 'Swimming', 'Photography', 'Camping'],
    bestTime: { id: 'Pagi hari', en: 'Morning' },
    duration: { id: '2–4 jam', en: '2–4 hours' },
    price: { id: 'Rp 10.000', en: 'IDR 10,000' },
    coordinates: { lat: -1.1200, lng: 101.5100 },
    muslimFriendly: true
  }
];

export const getDestinationById = (id) => destinations.find(d => d.id === id);
export const getDestinationsByRegion = (regionId) => destinations.filter(d => d.regionId === regionId);
export const getDestinationsByCategory = (category) => destinations.filter(d => d.category === category);
export const getFeaturedDestinations = () => destinations.filter(d => d.rating >= 4.7).slice(0, 8);
