import imgMasjidRayaSumbar from '../assets/gambar/Kota Padang/Masjid/Masjid Raya Syekh Ahmad Khatib Al-Minangkabawi.png';
import imgMasjidAgungNurulImanPadang from '../assets/gambar/Kota Padang/Masjid/Masjid Agung Nurul Iman.jpg';
import imgMasjidRayaBukittinggi from '../assets/gambar/Kota Bukittinggi/Masjid/Masjid Raya Bukittinggi (1).jpg';
import imgMasjidAsasiPadangPanjang from '../assets/gambar/Kota Padang panjang/Masjid/Masjid Asasi.jpg';
import imgMasjidAgungIsraPayakumbuh from '../assets/gambar/Kota Payakumbuh/Hotel/Mangkuto Hotel_.jpg';
import imgMasjidRayaPariaman from '../assets/gambar/Kota Pariaman/Masjid/Masjid Raya Pariaman.jpg';
import imgMasjidNurulIslamSawahlunto from '../assets/gambar/Kota Sawahlunto/Masjid/Masjid Agung Nurul Islam.jpg';
import imgMasjidAgungAlMuhsininSolok from '../assets/gambar/Kota Solok/Masjid/Masjid Agung Al Muhsinin.jpg';
import imgMasjidTuoKayuJao from '../assets/gambar/Kab. Solok/Masjid/Masjid Tuo Kayu Jao.jpg';
import imgGrandIslamicCenterPasamanBarat from '../assets/gambar/Kab. Pasaman Barat/Pantai Sasak & Pohon Seribu.png';
export const mosques = [
  // ==================== KOTA PADANG ====================
  {
    id: 'masjid-raya-sumbar',
    name: 'Masjid Raya Sumatera Barat',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    description: {
      id: 'Masjid kebanggaan Sumatera Barat dengan arsitektur khas Minangkabau yang megah. Atap bergonjong tanpa kubah bulat â€” karya arsitektur modern yang terinspirasi budaya lokal.',
      en: 'West Sumatra\'s pride mosque with magnificent Minangkabau architecture. Pointed roofs without round domes â€” modern architecture inspired by local culture.'
    },
    image: imgMasjidRayaSumbar,
    address: 'Jl. Khatib Sulaiman, Padang',
    capacity: 20000,
    facilities: ['Tempat Wudhu', 'Parkir Luas', 'Toilet', 'Perpustakaan', 'Kantor', 'Ruang Serbaguna'],
    rating: 4.9,
    reviewCount: 567,
    coordinates: { lat: -0.9050, lng: 100.3614 },
    tags: ['iconic', 'minangkabau-architecture', 'landmark', 'large']
  },
  {
    id: 'masjid-agung-nurul-iman-padang',
    name: 'Masjid Agung Nurul Iman',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    description: {
      id: 'Masjid agung pusat Kota Padang yang bersejarah. Terletak di kawasan alun-alun kota dengan arsitektur yang elegan.',
      en: 'Historic grand mosque in the center of Padang city. Located in the city square area with elegant architecture.'
    },
    image: imgMasjidAgungNurulImanPadang,
    address: 'Jl. M. Yamin, Padang',
    capacity: 5000,
    facilities: ['Tempat Wudhu', 'Parkir', 'Toilet', 'Kantor'],
    rating: 4.7,
    reviewCount: 234,
    coordinates: { lat: -0.9596, lng: 100.3534 },
    tags: ['historic', 'central', 'large']
  },

  // ==================== KOTA BUKITTINGGI ====================
  {
    id: 'masjid-raya-bukittinggi',
    name: 'Masjid Raya Bukittinggi',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    description: {
      id: 'Masjid raya bersejarah di pusat Kota Bukittinggi. Dekat dengan Jam Gadang dan Pasar Atas, menjadi masjid utama bagi wisatawan dan warga.',
      en: 'Historic grand mosque in the center of Bukittinggi city. Near Jam Gadang and the Upper Market, the main mosque for tourists and residents.'
    },
    image: imgMasjidRayaBukittinggi,
    address: 'Jl. A. Yani, Bukittinggi',
    capacity: 3000,
    facilities: ['Tempat Wudhu', 'Parkir', 'Toilet'],
    rating: 4.7,
    reviewCount: 189,
    coordinates: { lat: -0.3055, lng: 100.3691 },
    tags: ['historic', 'central', 'tourist-friendly']
  },

  // ==================== KOTA PADANG PANJANG ====================
  {
    id: 'masjid-asasi-padang-panjang',
    name: 'Masjid Asasi',
    region: 'Kota Padang Panjang',
    regionId: 'kota-padang-panjang',
    description: {
      id: 'Masjid bersejarah di Kota Padang Panjang yang dikenal sebagai kota pusaka agama Islam di Sumatera Barat.',
      en: 'Historic mosque in Padang Panjang city known as the city of Islamic religious heritage in West Sumatra.'
    },
    image: imgMasjidAsasiPadangPanjang,
    address: 'Pusat Kota Padang Panjang',
    capacity: 2000,
    facilities: ['Tempat Wudhu', 'Parkir', 'Toilet'],
    rating: 4.5,
    reviewCount: 112,
    coordinates: { lat: -0.4600, lng: 100.4108 },
    tags: ['historic', 'central']
  },

  // ==================== KOTA PAYAKUMBUH ====================
  {
    id: 'masjid-agung-isra-payakumbuh',
    name: "Masjid Agung Isra'",
    region: 'Kota Payakumbuh',
    regionId: 'kota-payakumbuh',
    description: {
      id: 'Masjid agung Kota Payakumbuh yang megah dengan kapasitas besar dan fasilitas lengkap.',
      en: 'Magnificent grand mosque of Payakumbuh city with large capacity and complete facilities.'
    },
    image: imgMasjidAgungIsraPayakumbuh,
    address: 'Pusat Kota Payakumbuh',
    capacity: 4000,
    facilities: ['Tempat Wudhu', 'Parkir Luas', 'Toilet', 'Kantor'],
    rating: 4.6,
    reviewCount: 145,
    coordinates: { lat: -0.2269, lng: 100.6341 },
    tags: ['large', 'central', 'modern']
  },

  // ==================== KOTA PARIAMAN ====================
  {
    id: 'masjid-raya-pariaman',
    name: 'Masjid Raya Pariaman',
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    description: {
      id: 'Masjid raya Kota Pariaman yang menjadi pusat kegiatan keislaman masyarakat dan wisatawan.',
      en: 'Grand mosque of Pariaman city that serves as the center of Islamic activities for the community and tourists.'
    },
    image: imgMasjidRayaPariaman,
    address: 'Pusat Kota Pariaman',
    capacity: 3000,
    facilities: ['Tempat Wudhu', 'Parkir', 'Toilet'],
    rating: 4.5,
    reviewCount: 134,
    coordinates: { lat: -0.6276, lng: 100.1177 },
    tags: ['central', 'community']
  },

  // ==================== KOTA SAWAHLUNTO ====================
  {
    id: 'masjid-nurul-islam-sawahlunto',
    name: 'Masjid Nurul Islam',
    region: 'Kota Sawahlunto',
    regionId: 'kota-sawahlunto',
    description: {
      id: 'Masjid utama Kota Sawahlunto yang berdiri kokoh di tengah kota heritage ini.',
      en: 'Main mosque of Sawahlunto city standing firmly in the center of this heritage city.'
    },
    image: imgMasjidNurulIslamSawahlunto,
    address: 'Pusat Kota Sawahlunto',
    capacity: 1500,
    facilities: ['Tempat Wudhu', 'Parkir', 'Toilet'],
    rating: 4.4,
    reviewCount: 78,
    coordinates: { lat: -0.6818, lng: 100.7770 },
    tags: ['central', 'heritage-city']
  },

  // ==================== KOTA SOLOK ====================
  {
    id: 'masjid-agung-al-muhsinin-solok',
    name: 'Masjid Agung Al-Muhsinin',
    region: 'Kota Solok',
    regionId: 'kota-solok',
    description: {
      id: 'Masjid agung Kota Solok dengan desain yang indah dan fasilitas yang memadai.',
      en: 'Grand mosque of Solok city with beautiful design and adequate facilities.'
    },
    image: imgMasjidAgungAlMuhsininSolok,
    address: 'Jl. KH. Ahmad Dahlan, Solok',
    capacity: 3500,
    facilities: ['Tempat Wudhu', 'Parkir', 'Toilet', 'Kantor'],
    rating: 4.5,
    reviewCount: 112,
    coordinates: { lat: -0.7978, lng: 100.6568 },
    tags: ['central', 'large']
  },

  // ==================== KABUPATEN SOLOK ====================
  {
    id: 'masjid-tuo-kayu-jao',
    name: 'Masjid Tuo Kayu Jao',
    region: 'Kabupaten Solok',
    regionId: 'kabupaten-solok',
    description: {
      id: 'Masjid tertua di Sumatera Barat yang diperkirakan berusia 400+ tahun. Arsitektur kuno tanpa paku dengan material kayu pilihan.',
      en: 'Oldest mosque in West Sumatra estimated to be 400+ years old. Ancient architecture without nails using selected wood materials.'
    },
    image: imgMasjidTuoKayuJao,
    address: 'Nagari Kayu Jao, Kabupaten Solok',
    capacity: 500,
    facilities: ['Tempat Wudhu', 'Parkir'],
    rating: 4.8,
    reviewCount: 189,
    coordinates: { lat: -1.1500, lng: 100.7500 },
    tags: ['historic', 'ancient', 'heritage', 'wooden', 'must-visit']
  },

  // ==================== KABUPATEN PASAMAN BARAT ====================
  {
    id: 'grand-islamic-center-pasaman-barat',
    name: 'Grand Islamic Center Pasaman Barat',
    region: 'Kabupaten Pasaman Barat',
    regionId: 'kabupaten-pasaman-barat',
    description: {
      id: 'Masjid megah dan pusat keislaman terbesar di Pasaman Barat dengan arsitektur modern dan fasilitas lengkap.',
      en: 'Magnificent mosque and largest Islamic center in Pasaman Barat with modern architecture and complete facilities.'
    },
    image: imgGrandIslamicCenterPasamanBarat,
    address: 'Simpang Empat, Pasaman Barat',
    capacity: 8000,
    facilities: ['Tempat Wudhu', 'Parkir Luas', 'Toilet', 'Perpustakaan', 'Kantor', 'Aula'],
    rating: 4.7,
    reviewCount: 156,
    coordinates: { lat: 0.0806, lng: 99.8667 },
    tags: ['large', 'modern', 'islamic-center', 'landmark']
  }
];

export const getMosqueById = (id) => mosques.find(m => m.id === id);
export const getMosquesByRegion = (regionId) => mosques.filter(m => m.regionId === regionId);
