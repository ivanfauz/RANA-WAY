import imgGrandRockyBukittinggi from '../assets/gambar/Kota Bukittinggi/Hotel & Penginapan/grand-rocky-hotel-bukittinggi_15855390321.jpg';
import imgNovotelBukittinggi from '../assets/gambar/Kota Bukittinggi/Hotel & Penginapan/Novotel Bukittinggi_.jpg';
import imgCampagoBukittinggi from '../assets/gambar/Kota Bukittinggi/Hotel & Penginapan/Campago Hotel_.jpg';
import imgHasibaHotelPadangPanjang from '../assets/gambar/Kota Padang panjang/Hotel & Penginapan/Hasiba Hotel.jpg';
import imgPangeranPadangPanjang from '../assets/gambar/Kota Padang/Hotel/Pangeran Hotel_.webp';
import imgMangkutoHotelPayakumbuh from '../assets/gambar/Kota Payakumbuh/Hotel/Mangkuto Hotel_.jpg';
import imgNanTonggaPariaman from '../assets/gambar/Kota Pariaman/Hotel/nan-tongga-beach-pariaman-6dde9fed63dc84538879800ea8219191.jpg';
import imgParaiCityGardenSawahlunto from '../assets/gambar/Kota Sawahlunto/Hotel/Parai City Garden Hotel.jpg';
import imgNuansaManinjauResort from '../assets/gambar/Kab. Agam/Resort/Parkside Nuansa Maninjau Resort.webp';
import imgEmersiaHotelTanahDatar from '../assets/gambar/Kab. Tanah Datar/Hotel/Emersia Hotel & Resort.jpg';
import imgLabuanSundayResort from '../assets/gambar/Kab. Pesisir Selatan/Resort/Labuan Sunday Resort.jpg';
import imgCentralLakeResortSolok from '../assets/gambar/Kab. Solok/Resort/De Alahan.jpg';
import imgAloitaResortMentawai from '../assets/gambar/Kab. Kepulauan Mentawai/Resort/Aloita Resort.jpg';
import imgMuaraHotelPasamanBarat from '../assets/gambar/Kota Bukittinggi/Hotel & Penginapan/Muara Hotel.jpg';
import imgDmaxHotelPadangPariaman from '../assets/gambar/Kota Pariaman/Hotel/nan-tongga-beach-pariaman-6dde9fed63dc84538879800ea8219191.jpg';
import imgBobocabinHarau from '../assets/gambar/Kab. Limah Puluh Kota/Penginapan/Harau Sky.jpeg';
import imgGajahMahkotaSolok from '../assets/gambar/Kab. Solok/Resort/De Alahan.jpg';
import imgHomestayRumahGadangSolselatan from '../assets/gambar/Kab. Solok Selatan/Seribu_Rumah_Gadang.jpg';
import imgSakaDharmasraya from '../assets/gambar/Kab. Dharmasraya/Hotel/Hotel Sakato Jaya.jpg';
export const hotels = [
  // ==================== KOTA BUKITTINGGI ====================
  {
    id: 'grand-rocky-bukittinggi',
    name: 'Grand Rocky Hotel',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    address: 'Jl. A. Yani No. 1, Bukittinggi',
    description: {
      id: 'Hotel bintang 4 dengan pemandangan Ngarai Sianok yang spektakuler. Fasilitas lengkap, restoran halal, dan lokasi strategis dekat Jam Gadang.',
      en: 'Four-star hotel with spectacular Sianok Canyon views. Complete facilities, halal restaurant, and strategic location near Jam Gadang.'
    },
    rating: 4.5,
    reviewCount: 189,
    stars: 4,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 450000, max: 1200000 },
    image: imgGrandRockyBukittinggi,
    amenities: ['WiFi Gratis', 'Kolam Renang', 'Restoran Halal', 'Parkir', 'AC', 'TV', 'Room Service', 'Spa'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 450000, capacity: 2, description: { id: 'Kamar nyaman dengan pemandangan kota', en: 'Comfortable room with city view' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 650000, capacity: 2, description: { id: 'Kamar luas dengan pemandangan Ngarai Sianok', en: 'Spacious room with Sianok Canyon view' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 950000, capacity: 4, description: { id: 'Kamar keluarga luas dengan 2 kasur terpisah', en: 'Spacious family room with 2 separate beds' }, image: null },
      { id: 'suite', name: { id: 'Suite', en: 'Suite' }, price: 1200000, capacity: 2, description: { id: 'Suite mewah dengan fasilitas terbaik', en: 'Luxury suite with premium facilities' }, image: null }
    ]
  },
  {
    id: 'novotel-bukittinggi',
    name: 'Novotel Bukittinggi',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    address: 'Jl. Laras Datuk Bandaro, Bukittinggi',
    description: {
      id: 'Hotel bintang 4 internasional dengan standar Accor Hotels. Fasilitas premium, kolam renang outdoor, dan pemandangan kota Bukittinggi yang memukau.',
      en: 'International four-star hotel with Accor Hotels standards. Premium facilities, outdoor pool, and stunning Bukittinggi city views.'
    },
    rating: 4.6,
    reviewCount: 234,
    stars: 4,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 650000, max: 1500000 },
    image: imgNovotelBukittinggi,
    amenities: ['WiFi Gratis', 'Kolam Renang', 'Restoran Halal', 'Gym', 'Parkir', 'AC', 'Room Service', 'Business Center'],
    rooms: [
      { id: 'superior', name: { id: 'Kamar Superior', en: 'Superior Room' }, price: 650000, capacity: 2, description: { id: 'Kamar modern dengan fasilitas lengkap', en: 'Modern room with complete facilities' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 850000, capacity: 2, description: { id: 'Kamar deluxe dengan bathtub', en: 'Deluxe room with bathtub' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 1200000, capacity: 4, description: { id: 'Kamar keluarga premium dengan ruang duduk terpisah', en: 'Premium family room with separate sitting area' }, image: null },
      { id: 'suite', name: { id: 'Junior Suite', en: 'Junior Suite' }, price: 1500000, capacity: 2, description: { id: 'Suite dengan ruang tamu terpisah', en: 'Suite with separate living room' }, image: null }
    ]
  },
  {
    id: 'campago-resort-bukittinggi',
    name: 'Campago Resort',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    address: 'Jl. Campago, Bukittinggi',
    description: {
      id: 'Resort eksklusif di lereng bukit dengan pemandangan alam yang luar biasa. Nuansa pedesaan Minangkabau dengan fasilitas modern.',
      en: 'Exclusive hillside resort with extraordinary natural views. Minangkabau rural ambiance with modern facilities.'
    },
    rating: 4.7,
    reviewCount: 156,
    stars: 4,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 800000, max: 2000000 },
    image: imgCampagoBukittinggi,
    amenities: ['WiFi Gratis', 'Kolam Renang Infinity', 'Restoran Halal', 'Spa', 'Parkir', 'Taman'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 800000, capacity: 2, description: { id: 'Kamar dengan pemandangan taman', en: 'Room with garden view' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 1200000, capacity: 2, description: { id: 'Kamar dengan pemandangan lembah', en: 'Room with valley view' }, image: null },
      { id: 'family', name: { id: 'Villa Keluarga', en: 'Family Villa' }, price: 2000000, capacity: 5, description: { id: 'Villa dengan taman pribadi dan kolam renang kecil', en: 'Villa with private garden and small pool' }, image: null }
    ]
  },

  // ==================== KOTA PADANG PANJANG ====================
  {
    id: 'hasiba-hotel-padang-panjang',
    name: 'Hasiba Hotel',
    region: 'Kota Padang Panjang',
    regionId: 'kota-padang-panjang',
    address: 'Jl. Sudirman, Padang Panjang',
    description: {
      id: 'Hotel nyaman di pusat kota Padang Panjang dengan pelayanan ramah dan fasilitas Muslim-friendly yang baik.',
      en: 'Comfortable hotel in the center of Padang Panjang city with friendly service and good Muslim-friendly facilities.'
    },
    rating: 4.2,
    reviewCount: 78,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 250000, max: 600000 },
    image: imgHasibaHotelPadangPanjang,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Parkir', 'AC', 'TV'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 250000, capacity: 2, description: { id: 'Kamar nyaman dengan fasilitas dasar', en: 'Comfortable room with basic facilities' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 400000, capacity: 2, description: { id: 'Kamar luas dengan fasilitas lengkap', en: 'Spacious room with complete facilities' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 600000, capacity: 4, description: { id: 'Kamar keluarga dengan 2 kasur', en: 'Family room with 2 beds' }, image: null }
    ]
  },
  {
    id: 'pangeran-padang-panjang',
    name: 'Pangeran Padang Panjang',
    region: 'Kota Padang Panjang',
    regionId: 'kota-padang-panjang',
    address: 'Jl. Sutan Sahrir, Padang Panjang',
    description: {
      id: 'Hotel bisnis dan keluarga dengan fasilitas lengkap di Padang Panjang. Dekat dengan pusat seni dan budaya.',
      en: 'Business and family hotel with complete facilities in Padang Panjang. Near arts and cultural center.'
    },
    rating: 4.3,
    reviewCount: 92,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 300000, max: 700000 },
    image: imgPangeranPadangPanjang,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Parkir', 'Meeting Room', 'AC'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 300000, capacity: 2, description: { id: 'Kamar standar yang nyaman', en: 'Comfortable standard room' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 450000, capacity: 2, description: { id: 'Kamar deluxe dengan fasilitas lebih', en: 'Deluxe room with extra facilities' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 700000, capacity: 4, description: { id: 'Kamar keluarga luas', en: 'Spacious family room' }, image: null }
    ]
  },

  // ==================== KOTA PAYAKUMBUH ====================
  {
    id: 'mangkuto-hotel-payakumbuh',
    name: 'Mangkuto Hotel',
    region: 'Kota Payakumbuh',
    regionId: 'kota-payakumbuh',
    address: 'Jl. Sudirman, Payakumbuh',
    description: {
      id: 'Hotel terbaik di Payakumbuh dengan lokasi strategis dan fasilitas lengkap untuk perjalanan bisnis maupun wisata.',
      en: 'Best hotel in Payakumbuh with strategic location and complete facilities for business and leisure travel.'
    },
    rating: 4.3,
    reviewCount: 112,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 280000, max: 650000 },
    image: imgMangkutoHotelPayakumbuh,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Parkir', 'AC', 'Meeting Room'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 280000, capacity: 2, description: { id: 'Kamar nyaman di pusat kota', en: 'Comfortable room in city center' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 420000, capacity: 2, description: { id: 'Kamar lebih luas dengan fasilitas premium', en: 'Larger room with premium facilities' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 650000, capacity: 4, description: { id: 'Kamar keluarga dengan 2 kasur double', en: 'Family room with 2 double beds' }, image: null }
    ]
  },

  // ==================== KOTA PARIAMAN ====================
  {
    id: 'nan-tongga-pariaman',
    name: 'Nan Tongga Beach Hotel',
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    address: 'Jl. Pantai Gondoriah, Pariaman',
    description: {
      id: 'Hotel tepi pantai di Pariaman dengan pemandangan laut yang indah. Lokasi strategis dekat Pantai Gandoriah.',
      en: 'Beachfront hotel in Pariaman with beautiful sea views. Strategic location near Gandoriah Beach.'
    },
    rating: 4.2,
    reviewCount: 89,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 300000, max: 700000 },
    image: imgNanTonggaPariaman,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Kolam Renang', 'Pantai Pribadi', 'Parkir'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 300000, capacity: 2, description: { id: 'Kamar nyaman dekat pantai', en: 'Comfortable room near beach' }, image: null },
      { id: 'seaview', name: { id: 'Kamar Sea View', en: 'Sea View Room' }, price: 500000, capacity: 2, description: { id: 'Kamar dengan pemandangan laut langsung', en: 'Room with direct sea view' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 700000, capacity: 4, description: { id: 'Kamar keluarga dengan pemandangan laut', en: 'Family room with sea view' }, image: null }
    ]
  },

  // ==================== KOTA SAWAHLUNTO ====================
  {
    id: 'parai-city-garden-sawahlunto',
    name: 'Parai City Garden Hotel',
    region: 'Kota Sawahlunto',
    regionId: 'kota-sawahlunto',
    address: 'Jl. Imam Bonjol, Sawahlunto',
    description: {
      id: 'Hotel terbaik di Sawahlunto dengan nuansa kota heritage. Dikelilingi taman indah dan dekat dengan museum-museum bersejarah.',
      en: 'Best hotel in Sawahlunto with heritage city ambiance. Surrounded by beautiful gardens and near historic museums.'
    },
    rating: 4.4,
    reviewCount: 134,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 350000, max: 800000 },
    image: imgParaiCityGardenSawahlunto,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Taman', 'Parkir', 'AC', 'Meeting Room'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 350000, capacity: 2, description: { id: 'Kamar nyaman dengan pemandangan taman', en: 'Comfortable room with garden view' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 550000, capacity: 2, description: { id: 'Kamar deluxe dengan nuansa heritage', en: 'Deluxe room with heritage ambiance' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 800000, capacity: 4, description: { id: 'Kamar keluarga luas dengan taman pribadi', en: 'Spacious family room with private garden' }, image: null }
    ]
  },

  // ==================== KABUPATEN AGAM ====================
  {
    id: 'nuansa-maninjau-resort',
    name: 'Nuansa Maninjau Resort',
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    address: 'Jl. Maninjau Nagari, Kabupaten Agam',
    description: {
      id: 'Resort tepi danau dengan pemandangan Danau Maninjau yang spektakuler. Bungalow-bungalow tradisional dengan fasilitas modern.',
      en: 'Lakeside resort with spectacular Lake Maninjau views. Traditional bungalows with modern facilities.'
    },
    rating: 4.6,
    reviewCount: 145,
    stars: 4,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 500000, max: 1500000 },
    image: imgNuansaManinjauResort,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'View Danau', 'Taman', 'Parkir', 'Water Sport'],
    rooms: [
      { id: 'bungalow-standard', name: { id: 'Bungalow Standard', en: 'Standard Bungalow' }, price: 500000, capacity: 2, description: { id: 'Bungalow dengan pemandangan taman', en: 'Bungalow with garden view' }, image: null },
      { id: 'bungalow-lake', name: { id: 'Bungalow Lake View', en: 'Lake View Bungalow' }, price: 850000, capacity: 2, description: { id: 'Bungalow dengan pemandangan langsung ke danau', en: 'Bungalow with direct lake view' }, image: null },
      { id: 'family-villa', name: { id: 'Villa Keluarga', en: 'Family Villa' }, price: 1500000, capacity: 5, description: { id: 'Villa keluarga dengan dapur dan teras danau', en: 'Family villa with kitchen and lake terrace' }, image: null }
    ]
  },

  // ==================== KABUPATEN TANAH DATAR ====================
  {
    id: 'emersia-hotel-tanah-datar',
    name: 'Emersia Hotel & Resort',
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    address: 'Jl. Sudirman, Batusangkar',
    description: {
      id: 'Hotel resort terbaik di Tanah Datar dengan pemandangan sawah dan pegunungan yang memesona. Dekat dengan Istano Basa Pagaruyung.',
      en: 'Best resort hotel in Tanah Datar with captivating rice field and mountain views. Near Istano Basa Pagaruyung.'
    },
    rating: 4.5,
    reviewCount: 167,
    stars: 4,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 450000, max: 1200000 },
    image: imgEmersiaHotelTanahDatar,
    amenities: ['WiFi Gratis', 'Kolam Renang', 'Restoran Halal', 'Spa', 'Taman', 'Parkir'],
    rooms: [
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 450000, capacity: 2, description: { id: 'Kamar dengan pemandangan sawah', en: 'Room with rice field view' }, image: null },
      { id: 'superior', name: { id: 'Kamar Superior', en: 'Superior Room' }, price: 650000, capacity: 2, description: { id: 'Kamar superior dengan pemandangan gunung', en: 'Superior room with mountain view' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 1000000, capacity: 4, description: { id: 'Kamar keluarga dengan ruang tamu terpisah', en: 'Family room with separate living area' }, image: null },
      { id: 'suite', name: { id: 'Suite Minangkabau', en: 'Minangkabau Suite' }, price: 1200000, capacity: 2, description: { id: 'Suite mewah bergaya Minangkabau', en: 'Luxurious Minangkabau-style suite' }, image: null }
    ]
  },

  // ==================== KABUPATEN PESISIR SELATAN ====================
  {
    id: 'labuan-sunday-resort',
    name: 'Labuan Sunday Resort',
    region: 'Kabupaten Pesisir Selatan',
    regionId: 'kabupaten-pesisir-selatan',
    address: 'Kawasan Mandeh, Pesisir Selatan',
    description: {
      id: 'Resort eksotis di Kawasan Mandeh dengan bungalow-bungalow di tepi pantai. Lokasi terbaik untuk menikmati keindahan Kawasan Mandeh.',
      en: 'Exotic resort in Mandeh Area with beachfront bungalows. Best location to enjoy the beauty of the Mandeh Area.'
    },
    rating: 4.7,
    reviewCount: 134,
    stars: 4,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 600000, max: 2000000 },
    image: imgLabuanSundayResort,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Snorkeling', 'Island Hopping', 'Pantai Pribadi'],
    rooms: [
      { id: 'bungalow', name: { id: 'Bungalow Pantai', en: 'Beach Bungalow' }, price: 600000, capacity: 2, description: { id: 'Bungalow tepi pantai dengan pemandangan laut', en: 'Beachfront bungalow with sea view' }, image: null },
      { id: 'villa', name: { id: 'Villa Mandeh', en: 'Mandeh Villa' }, price: 1500000, capacity: 4, description: { id: 'Villa eksklusif dengan kolam renang pribadi', en: 'Exclusive villa with private pool' }, image: null },
      { id: 'family', name: { id: 'Bungalow Keluarga', en: 'Family Bungalow' }, price: 2000000, capacity: 6, description: { id: 'Bungalow keluarga besar di tepi pantai', en: 'Large family bungalow on the beachfront' }, image: null }
    ]
  },

  // ==================== KABUPATEN SOLOK ====================
  {
    id: 'central-lake-resort-solok',
    name: 'Central Lake Resort',
    region: 'Kabupaten Solok',
    regionId: 'kabupaten-solok',
    address: 'Jl. Danau Kembar, Alahan Panjang',
    description: {
      id: 'Resort di ketinggian dengan pemandangan Danau Kembar yang menakjubkan. Udara sejuk dan pengalaman agrowisata yang autentik.',
      en: 'Highland resort with stunning Twin Lakes views. Cool air and authentic agro-tourism experience.'
    },
    rating: 4.5,
    reviewCount: 89,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 400000, max: 1000000 },
    image: imgCentralLakeResortSolok,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'View Danau', 'Kebun Teh', 'Trekking Guide'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 400000, capacity: 2, description: { id: 'Kamar nyaman dengan udara pegunungan', en: 'Comfortable room with mountain air' }, image: null },
      { id: 'lake-view', name: { id: 'Kamar Lake View', en: 'Lake View Room' }, price: 650000, capacity: 2, description: { id: 'Kamar dengan pemandangan langsung ke danau kembar', en: 'Room with direct twin lakes view' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 1000000, capacity: 4, description: { id: 'Kamar keluarga dengan teras dan view danau', en: 'Family room with terrace and lake view' }, image: null }
    ]
  },

  // ==================== KABUPATEN KEPULAUAN MENTAWAI ====================
  {
    id: 'aloita-resort-mentawai',
    name: 'Aloita Resort',
    region: 'Kabupaten Kepulauan Mentawai',
    regionId: 'kabupaten-kepulauan-mentawai',
    address: 'Pulau Sipora, Kepulauan Mentawai',
    description: {
      id: 'Resort eksklusif di Kepulauan Mentawai dengan fasilitas surfing premium. Surga para peselancar dengan pemandangan laut yang tak tertandingi.',
      en: 'Exclusive resort in the Mentawai Islands with premium surfing facilities. Surfers paradise with unmatched ocean views.'
    },
    rating: 4.8,
    reviewCount: 167,
    stars: 4,
    familyFriendly: false,
    muslimFriendly: false,
    priceRange: { min: 1500000, max: 5000000 },
    image: imgAloitaResortMentawai,
    amenities: ['WiFi', 'Surfing Facilities', 'Diving', 'Restaurant', 'Boat Transfer'],
    rooms: [
      { id: 'bungalow', name: { id: 'Bungalow', en: 'Bungalow' }, price: 1500000, capacity: 2, description: { id: 'Bungalow dengan pemandangan laut', en: 'Bungalow with ocean view' }, image: null },
      { id: 'suite', name: { id: 'Suite Premium', en: 'Premium Suite' }, price: 5000000, capacity: 2, description: { id: 'Suite premium dengan fasilitas surfing eksklusif', en: 'Premium suite with exclusive surfing facilities' }, image: null }
    ]
  },

  // ==================== KABUPATEN PASAMAN BARAT ====================
  {
    id: 'muara-hotel-pasaman-barat',
    name: 'Muara Hotel',
    region: 'Kabupaten Pasaman Barat',
    regionId: 'kabupaten-pasaman-barat',
    address: 'Jl. Raya, Simpang Empat, Pasaman Barat',
    description: {
      id: 'Hotel nyaman di Pasaman Barat sebagai base camp untuk menjelajahi Pantai Sasak dan Gunung Talamau.',
      en: 'Comfortable hotel in Pasaman Barat as base camp for exploring Sasak Beach and Mount Talamau.'
    },
    rating: 4.1,
    reviewCount: 67,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 250000, max: 550000 },
    image: imgMuaraHotelPasamanBarat,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Parkir', 'AC'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 250000, capacity: 2, description: { id: 'Kamar nyaman dengan fasilitas dasar', en: 'Comfortable room with basic facilities' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 550000, capacity: 4, description: { id: 'Kamar keluarga luas', en: 'Spacious family room' }, image: null }
    ]
  },

  // ==================== KABUPATEN PADANG PARIAMAN ====================
  {
    id: 'dmax-hotel-padang-pariaman',
    name: "D'Max Hotel",
    region: 'Kabupaten Padang Pariaman',
    regionId: 'kabupaten-padang-pariaman',
    address: 'Jl. Raya Padang-Bukittinggi, Padang Pariaman',
    description: {
      id: 'Hotel modern di jalur wisata Padang-Bukittinggi. Dekat dengan Air Terjun Nyarai dan akses mudah ke berbagai destinasi.',
      en: 'Modern hotel on the Padang-Bukittinggi tourist route. Near Nyarai Waterfall and easy access to various destinations.'
    },
    rating: 4.3,
    reviewCount: 98,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 300000, max: 700000 },
    image: imgDmaxHotelPadangPariaman,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Kolam Renang', 'Parkir', 'AC'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 300000, capacity: 2, description: { id: 'Kamar modern yang nyaman', en: 'Comfortable modern room' }, image: null },
      { id: 'deluxe', name: { id: 'Kamar Deluxe', en: 'Deluxe Room' }, price: 450000, capacity: 2, description: { id: 'Kamar deluxe dengan pemandangan taman', en: 'Deluxe room with garden view' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 700000, capacity: 4, description: { id: 'Kamar keluarga untuk 4 orang', en: 'Family room for 4 persons' }, image: null }
    ]
  },

  // ==================== KABUPATEN LIMA PULUH KOTA ====================
  {
    id: 'bobocabin-harau',
    name: 'Bobocabin Harau',
    region: 'Kabupaten Lima Puluh Kota',
    regionId: 'kabupaten-lima-puluh-kota',
    address: 'Lembah Harau, Lima Puluh Kota',
    description: {
      id: 'Glamping premium di dalam Lembah Harau dengan pemandangan tebing granit yang spektakuler. Kabin modern di tengah alam liar.',
      en: 'Premium glamping inside Harau Valley with spectacular granite cliff views. Modern cabins in the wilderness.'
    },
    rating: 4.8,
    reviewCount: 234,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 700000, max: 1500000 },
    image: imgBobocabinHarau,
    amenities: ['WiFi Gratis', 'Restoran', 'Pemandangan Tebing', 'Hiking', 'Air Terjun'],
    rooms: [
      { id: 'cabin-standard', name: { id: 'Kabin Standard', en: 'Standard Cabin' }, price: 700000, capacity: 2, description: { id: 'Kabin nyaman dengan pemandangan lembah', en: 'Comfortable cabin with valley view' }, image: null },
      { id: 'cabin-cliff', name: { id: 'Kabin Cliff View', en: 'Cliff View Cabin' }, price: 1000000, capacity: 2, description: { id: 'Kabin dengan pemandangan tebing granit langsung', en: 'Cabin with direct granite cliff view' }, image: null },
      { id: 'cabin-family', name: { id: 'Kabin Keluarga', en: 'Family Cabin' }, price: 1500000, capacity: 4, description: { id: 'Kabin keluarga luas di tengah lembah', en: 'Spacious family cabin in the valley' }, image: null }
    ]
  },

  // ==================== KOTA SOLOK ====================
  {
    id: 'gajah-mahkota-solok',
    name: 'Gajah Mahkota Hotel',
    region: 'Kota Solok',
    regionId: 'kota-solok',
    address: 'Jl. Mohammad Hatta, Solok',
    description: {
      id: 'Hotel nyaman di pusat Kota Solok dengan akses mudah ke berbagai destinasi di Kabupaten Solok.',
      en: 'Comfortable hotel in Solok city center with easy access to various destinations in Solok Regency.'
    },
    rating: 4.1,
    reviewCount: 56,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 250000, max: 550000 },
    image: imgGajahMahkotaSolok,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Parkir', 'AC'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 250000, capacity: 2, description: { id: 'Kamar standar yang nyaman', en: 'Comfortable standard room' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 550000, capacity: 4, description: { id: 'Kamar keluarga untuk keluarga kecil', en: 'Family room for small families' }, image: null }
    ]
  },

  // ==================== KABUPATEN SOLOK SELATAN ====================
  {
    id: 'homestay-rumah-gadang-solselatan',
    name: 'Homestay Rumah Gadang',
    region: 'Kabupaten Solok Selatan',
    regionId: 'kabupaten-solok-selatan',
    address: 'Kawasan Seribu Rumah Gadang, Muaro Sijunjung',
    description: {
      id: 'Pengalaman menginap autentik di Rumah Gadang asli Minangkabau. Menikmati kehidupan adat dan tradisi Minangkabau langsung dari sumbernya.',
      en: 'Authentic overnight experience in a real Minangkabau Rumah Gadang. Enjoying customary life and Minangkabau traditions directly from the source.'
    },
    rating: 4.7,
    reviewCount: 123,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 350000, max: 900000 },
    image: imgHomestayRumahGadangSolselatan,
    amenities: ['Sarapan Tradisional', 'Pengalaman Budaya', 'Tour Guide Lokal', 'WiFi'],
    rooms: [
      { id: 'bilik-standard', name: { id: 'Bilik Standard', en: 'Standard Room' }, price: 350000, capacity: 2, description: { id: 'Bilik tradisional Rumah Gadang yang autentik', en: 'Authentic traditional Rumah Gadang room' }, image: null },
      { id: 'bilik-family', name: { id: 'Bilik Keluarga', en: 'Family Room' }, price: 900000, capacity: 4, description: { id: 'Bilik keluarga di Rumah Gadang dengan teras', en: 'Family room in Rumah Gadang with terrace' }, image: null }
    ]
  },

  // ==================== KABUPATEN DHARMASRAYA ====================
  {
    id: 'saka-dharmasraya',
    name: 'Saka Hotel Dharmasraya',
    region: 'Kabupaten Dharmasraya',
    regionId: 'kabupaten-dharmasraya',
    address: 'Jl. Lintas Sumatera, Pulau Punjung',
    description: {
      id: 'Hotel modern di Dharmasraya sebagai base camp untuk menjelajahi Danau Hijau dan arung jeram.',
      en: 'Modern hotel in Dharmasraya as base camp for exploring Green Lake and white water rafting.'
    },
    rating: 4.0,
    reviewCount: 45,
    stars: 3,
    familyFriendly: true,
    muslimFriendly: true,
    priceRange: { min: 220000, max: 500000 },
    image: imgSakaDharmasraya,
    amenities: ['WiFi Gratis', 'Restoran Halal', 'Parkir', 'AC'],
    rooms: [
      { id: 'standard', name: { id: 'Kamar Standard', en: 'Standard Room' }, price: 220000, capacity: 2, description: { id: 'Kamar standar yang nyaman', en: 'Comfortable standard room' }, image: null },
      { id: 'family', name: { id: 'Kamar Keluarga', en: 'Family Room' }, price: 500000, capacity: 4, description: { id: 'Kamar keluarga luas', en: 'Spacious family room' }, image: null }
    ]
  }
];

export const getHotelById = (id) => hotels.find(h => h.id === id);
export const getHotelsByRegion = (regionId) => hotels.filter(h => h.regionId === regionId);
export const getMuslimFriendlyHotels = () => hotels.filter(h => h.muslimFriendly);
export const getFamilyFriendlyHotels = () => hotels.filter(h => h.familyFriendly);
