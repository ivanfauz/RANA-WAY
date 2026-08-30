import imgPadangPagiSore from '../assets/gambar/Kota Padang/Kuliner/RM Pagi Sore.jpg';
import imgPadangLamunTruk from '../assets/gambar/Kota Padang/Kuliner/Lamun Ombak.jpg';
import imgPadangSotoGaruda from '../assets/gambar/Kota Padang/Kuliner/Soto Garuda.jpg';
import imgPadangSateKms from '../assets/gambar/Kota Padang/Kuliner/Sate Mak Syukur.jpg';
import imgBukittinggiNasiKapau from '../assets/gambar/Kota Bukittinggi/Kuliner/Nasi Kapau.jpg';
import imgBukittinggiPisangKapik from '../assets/gambar/Kota Bukittinggi/Kuliner/Pisang Kapik.jpg';
import imgPadpanjangSateMakSyukur from '../assets/gambar/Kota Padang/Kuliner/Sate Mak Syukur.jpg';
import imgPadpanjangRmPakDatak from '../assets/gambar/Kota Padang panjang/Kuliner/RM Apak Datuk.jpg';
import imgPayakumbuhMartabakKubang from '../assets/gambar/Kota Padang/Kuliner/Martabak Kubang Hayuda.jpeg';
import imgPayakumbuhPongek from '../assets/gambar/Kota Payakumbuh/Kuliner/Pongek.jpg';
import imgPariamanNasiSek from '../assets/gambar/Kota Pariaman/Kuliner/Nasi Sek.jpg';
import imgPariamanSateLokan from '../assets/gambar/Kab. Pesisir Selatan/Kuliner/Sate Lokan.jpg';
import imgSawahluntoDendengBatokok from '../assets/gambar/Kota Bukittinggi/Kuliner/Dendeng Batokok.jpg';
import imgAgamItiakLadoMudo from '../assets/gambar/Kota Bukittinggi/Kuliner/Itiak Lado Mudo.jpg';
import imgAgamPalaiRinuak from '../assets/gambar/Kab. Agam/Kuliner/Palai Rinuak.jpg';
import imgTanahdatarKopiKawaDaun from '../assets/gambar/Kab. Tanah Datar/Kuliner/Kopi Kawa Daun.jpg';
import imgTanahdatarBika from '../assets/gambar/Kab. Tanah Datar/Kuliner/Bika Talago.jpg';
import imgSolokKopiSolokRadjo from '../assets/gambar/Kab. Solok/Kuliner/Kopi Solok Radjo.png';
import imgSolokIkanDanau from '../assets/gambar/Kab. Solok/Danau Hijau.webp';
import imgPadpariamanSalaLauak from '../assets/gambar/Kota Pariaman/Kuliner/Sala Lauak.jpg';
import imgPadpariamanNasiSala from '../assets/gambar/Kota Pariaman/Kuliner/Nasi Sala.webp';
export const culinary = [
  // ==================== KOTA PADANG ====================
  {
    id: 'padang-pagi-sore',
    name: 'Rumah Makan Pagi Sore',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Rumah makan Padang legendaris dengan cita rasa autentik. Menu andalan: gulai kepala ikan kakap, rendang, dan berbagai lauk khas Minangkabau.',
      en: 'Legendary Padang restaurant with authentic flavors. Signature dishes: grouper head curry, rendang, and various Minangkabau specialties.'
    },
    image: imgPadangPagiSore,
    rating: 4.7,
    reviewCount: 456,
    priceRange: { min: 25000, max: 80000 },
    halal: true,
    tags: ['padang-food', 'rendang', 'legendary', 'local'],
    openHours: '07:00 - 22:00',
    address: 'Jl. Bundo Kanduang, Padang',
    muslimFriendly: true
  },
  {
    id: 'padang-lamun-truk',
    name: 'Lamun Truk',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Kuliner malam legendaris Padang. Mie kepiting, laksa, dan berbagai hidangan seafood yang disajikan hingga larut malam.',
      en: 'Legendary Padang night dining. Crab noodles, laksa, and various seafood dishes served until late night.'
    },
    image: imgPadangLamunTruk,
    rating: 4.6,
    reviewCount: 312,
    priceRange: { min: 30000, max: 100000 },
    halal: true,
    tags: ['seafood', 'mie', 'night-food', 'legendary'],
    openHours: '18:00 - 02:00',
    address: 'Jl. Nipah, Padang',
    muslimFriendly: true
  },
  {
    id: 'padang-soto-garuda',
    name: 'Soto Garuda',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Soto khas Padang dengan kuah bening gurih dan isian daging sapi empuk. Sarapan favorit warga Padang sejak puluhan tahun.',
      en: 'Padang-style soto with clear savory broth and tender beef filling. Favorite breakfast of Padang residents for decades.'
    },
    image: imgPadangSotoGaruda,
    rating: 4.5,
    reviewCount: 234,
    priceRange: { min: 20000, max: 45000 },
    halal: true,
    tags: ['soto', 'soup', 'breakfast', 'local'],
    openHours: '06:00 - 14:00',
    address: 'Jl. M. Yamin, Padang',
    muslimFriendly: true
  },
  {
    id: 'padang-sate-kms',
    name: 'Sate KMS',
    region: 'Kota Padang',
    regionId: 'kota-padang',
    category: 'culinary',
    type: 'food-stall',
    description: {
      id: 'Sate Padang terenak dengan bumbu kuah kuning khas yang kaya rempah. Sate kuda dan sapi dengan cita rasa otentik.',
      en: 'Delicious Padang satay with distinctive rich yellow sauce. Horse and beef satay with authentic flavors.'
    },
    image: imgPadangSateKms,
    rating: 4.6,
    reviewCount: 289,
    priceRange: { min: 25000, max: 50000 },
    halal: true,
    tags: ['sate', 'padang', 'street-food', 'legendary'],
    openHours: '10:00 - 21:00',
    address: 'Kawasan Simpang Kandang, Padang',
    muslimFriendly: true
  },

  // ==================== KOTA BUKITTINGGI ====================
  {
    id: 'bukittinggi-nasi-kapau',
    name: 'Nasi Kapau',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Nasi kapau khas Bukittinggi dengan aneka lauk yang disajikan di atas nampan tinggi. Berbeda dengan nasi Padang biasa — gulai nangka, gajeboh, dan cangcang adalah keistimewaannya.',
      en: 'Bukittinggi-style kapau rice with various dishes served on a tall tray. Different from regular Padang rice — jackfruit curry, gajeboh, and cangcang are its specialties.'
    },
    image: imgBukittinggiNasiKapau,
    rating: 4.7,
    reviewCount: 345,
    priceRange: { min: 25000, max: 60000 },
    halal: true,
    tags: ['nasi-kapau', 'minangkabau', 'traditional', 'famous'],
    openHours: '07:00 - 20:00',
    address: 'Los Lambuang, Pasar Atas, Bukittinggi',
    muslimFriendly: true
  },
  {
    id: 'bukittinggi-pisang-kapik',
    name: 'Pisang Kapik',
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    category: 'culinary',
    type: 'snack',
    description: {
      id: 'Jajanan khas Bukittinggi — pisang yang dipanggang dan dikapik (dipipihkan) lalu diolesi dengan kelapa dan gula merah. Oleh-oleh favorit wisatawan.',
      en: 'Bukittinggi specialty snack — grilled and flattened banana coated with coconut and palm sugar. Favorite souvenir for tourists.'
    },
    image: imgBukittinggiPisangKapik,
    rating: 4.5,
    reviewCount: 189,
    priceRange: { min: 5000, max: 20000 },
    halal: true,
    tags: ['pisang-kapik', 'snack', 'souvenir', 'traditional'],
    openHours: '08:00 - 21:00',
    address: 'Kawasan Pasar Atas, Bukittinggi',
    muslimFriendly: true
  },

  // ==================== KOTA PADANG PANJANG ====================
  {
    id: 'padpanjang-sate-mak-syukur',
    name: 'Sate Mak Syukur',
    region: 'Kota Padang Panjang',
    regionId: 'kota-padang-panjang',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Sate Padang paling legendaris di Sumatera Barat. Sate Mak Syukur sudah berdiri sejak 1978 dengan resep kuah sate yang tidak berubah. Wajib dicoba!',
      en: 'The most legendary Padang satay in West Sumatra. Sate Mak Syukur has been operating since 1978 with an unchanged satay sauce recipe. A must-try!'
    },
    image: imgPadpanjangSateMakSyukur,
    rating: 4.9,
    reviewCount: 567,
    priceRange: { min: 25000, max: 55000 },
    halal: true,
    tags: ['sate', 'legendary', 'must-try', 'famous'],
    openHours: '10:00 - 21:00',
    address: 'Jl. Imam Bonjol, Padang Panjang',
    muslimFriendly: true
  },
  {
    id: 'padpanjang-rm-pak-datuk',
    name: 'Rumah Makan Pak Datuk',
    region: 'Kota Padang Panjang',
    regionId: 'kota-padang-panjang',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Rumah makan dengan masakan Minangkabau autentik yang menjadi favorit warga lokal dan wisatawan.',
      en: 'Restaurant with authentic Minangkabau cuisine that is a favorite of locals and tourists alike.'
    },
    image: imgPadpanjangRmPakDatak,
    rating: 4.5,
    reviewCount: 167,
    priceRange: { min: 25000, max: 70000 },
    halal: true,
    tags: ['minangkabau', 'traditional', 'local', 'authentic'],
    openHours: '07:00 - 21:00',
    address: 'Jl. Sutan Syahrir, Padang Panjang',
    muslimFriendly: true
  },

  // ==================== KOTA PAYAKUMBUH ====================
  {
    id: 'payakumbuh-martabak-kubang',
    name: 'Martabak Kubang Hayuda',
    region: 'Kota Payakumbuh',
    regionId: 'kota-payakumbuh',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Martabak telur Kubang yang terkenal di seluruh Sumatera Barat. Martabak tebal berisi daging dan telur dengan kuah kari yang gurih.',
      en: 'Kubang egg martabak famous throughout West Sumatra. Thick martabak filled with meat and eggs with savory curry sauce.'
    },
    image: imgPayakumbuhMartabakKubang,
    rating: 4.7,
    reviewCount: 289,
    priceRange: { min: 30000, max: 65000 },
    halal: true,
    tags: ['martabak', 'kubang', 'egg', 'famous'],
    openHours: '10:00 - 22:00',
    address: 'Jl. Prof. M. Yamin, Payakumbuh',
    muslimFriendly: true
  },
  {
    id: 'payakumbuh-pongek',
    name: 'Pongek Khas Payakumbuh',
    region: 'Kota Payakumbuh',
    regionId: 'kota-payakumbuh',
    category: 'culinary',
    type: 'food-stall',
    description: {
      id: 'Pongek adalah makanan khas berbahan singkong yang dimasak dengan santan dan gula merah. Kue tradisional yang mulai langka.',
      en: 'Pongek is a traditional food made from cassava cooked with coconut milk and palm sugar. A traditional cake that is becoming rare.'
    },
    image: imgPayakumbuhPongek,
    rating: 4.3,
    reviewCount: 89,
    priceRange: { min: 5000, max: 20000 },
    halal: true,
    tags: ['pongek', 'traditional', 'snack', 'cassava'],
    openHours: '08:00 - 18:00',
    address: 'Pasar Payakumbuh',
    muslimFriendly: true
  },

  // ==================== KOTA PARIAMAN ====================
  {
    id: 'pariaman-nasi-sek',
    name: 'Nasi Sek Pariaman',
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    category: 'culinary',
    type: 'food-stall',
    description: {
      id: 'Nasi sek adalah sarapan khas Pariaman — nasi putih panas dengan kuah gulai ikan dan berbagai lauk sederhana yang mengenyangkan.',
      en: 'Nasi sek is Pariaman\'s typical breakfast — hot white rice with fish curry sauce and various simple side dishes.'
    },
    image: imgPariamanNasiSek,
    rating: 4.4,
    reviewCount: 156,
    priceRange: { min: 15000, max: 35000 },
    halal: true,
    tags: ['nasi-sek', 'breakfast', 'local', 'pariaman'],
    openHours: '05:00 - 11:00',
    address: 'Pasar Pariaman',
    muslimFriendly: true
  },
  {
    id: 'pariaman-sate-lokan',
    name: 'Sate Lokan',
    region: 'Kota Pariaman',
    regionId: 'kota-pariaman',
    category: 'culinary',
    type: 'food-stall',
    description: {
      id: 'Sate berbahan kerang lokan (sejenis kerang khas pesisir) yang dibakar dengan bumbu khas. Kuliner bahari yang unik dari Pariaman.',
      en: 'Satay made from lokan shellfish (a type of coastal shellfish) grilled with special spices. Unique maritime cuisine from Pariaman.'
    },
    image: imgPariamanSateLokan,
    rating: 4.5,
    reviewCount: 134,
    priceRange: { min: 25000, max: 50000 },
    halal: true,
    tags: ['sate-lokan', 'seafood', 'unique', 'pariaman'],
    openHours: '10:00 - 21:00',
    address: 'Kawasan Pantai Gandoriah, Pariaman',
    muslimFriendly: true
  },

  // ==================== KOTA SAWAHLUNTO ====================
  {
    id: 'sawahlunto-dendeng-batokok',
    name: 'Dendeng Batokok Sawahlunto',
    region: 'Kota Sawahlunto',
    regionId: 'kota-sawahlunto',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Dendeng batokok adalah irisan tipis daging sapi yang dipukul-pukul lalu digoreng kering dan dimasak dengan cabai hijau. Kuliner khas Sawahlunto yang wajib dicoba.',
      en: 'Dendeng batokok is thinly sliced beef that is pounded, fried crispy, and cooked with green chilies. A must-try Sawahlunto specialty.'
    },
    image: imgSawahluntoDendengBatokok,
    rating: 4.6,
    reviewCount: 198,
    priceRange: { min: 35000, max: 75000 },
    halal: true,
    tags: ['dendeng', 'beef', 'traditional', 'sawahlunto'],
    openHours: '08:00 - 21:00',
    address: 'Pusat Kota Sawahlunto',
    muslimFriendly: true
  },

  // ==================== KABUPATEN AGAM ====================
  {
    id: 'agam-itiak-lado-mudo',
    name: 'Itiak Lado Mudo',
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Masakan bebek muda dengan cabai hijau khas Agam. Daging bebek muda yang empuk dengan kuah cabai hijau yang pedas segar.',
      en: 'Young duck cooked with green chilies typical of Agam. Tender young duck meat with spicy fresh green chili sauce.'
    },
    image: imgAgamItiakLadoMudo,
    rating: 4.7,
    reviewCount: 234,
    priceRange: { min: 35000, max: 75000 },
    halal: true,
    tags: ['duck', 'green-chili', 'agam', 'famous'],
    openHours: '10:00 - 21:00',
    address: 'Kawasan Maninjau, Kabupaten Agam',
    muslimFriendly: true
  },
  {
    id: 'agam-palai-rinuak',
    name: 'Palai Rinuak',
    region: 'Kabupaten Agam',
    regionId: 'kabupaten-agam',
    category: 'culinary',
    type: 'food-stall',
    description: {
      id: 'Ikan rinuak (ikan kecil khas Danau Maninjau) yang dibungkus daun pisang lalu dibakar. Kuliner unik yang hanya ada di Danau Maninjau.',
      en: 'Rinuak fish (small fish native to Lake Maninjau) wrapped in banana leaves and grilled. Unique cuisine found only at Lake Maninjau.'
    },
    image: imgAgamPalaiRinuak,
    rating: 4.6,
    reviewCount: 178,
    priceRange: { min: 20000, max: 45000 },
    halal: true,
    tags: ['rinuak', 'maninjau', 'grilled', 'unique'],
    openHours: '08:00 - 20:00',
    address: 'Tepi Danau Maninjau, Kabupaten Agam',
    muslimFriendly: true
  },

  // ==================== KABUPATEN TANAH DATAR ====================
  {
    id: 'tanahdatar-kopi-kawa-daun',
    name: 'Kopi Kawa Daun',
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    category: 'culinary',
    type: 'beverage',
    description: {
      id: 'Minuman unik khas Tanah Datar — kopi yang diseduh dari daun kopi (bukan biji) dan disajikan dalam tempurung kelapa. Tradisi turun temurun masyarakat Minangkabau.',
      en: 'Unique beverage typical of Tanah Datar — coffee brewed from coffee leaves (not beans) served in a coconut shell. A Minangkabau generational tradition.'
    },
    image: imgTanahdatarKopiKawaDaun,
    rating: 4.5,
    reviewCount: 156,
    priceRange: { min: 5000, max: 20000 },
    halal: true,
    tags: ['kawa-daun', 'coffee', 'traditional', 'unique'],
    openHours: '07:00 - 20:00',
    address: 'Warung-warung di Batusangkar',
    muslimFriendly: true
  },
  {
    id: 'tanahdatar-bika',
    name: 'Bika Khas Tanah Datar',
    region: 'Kabupaten Tanah Datar',
    regionId: 'kabupaten-tanah-datar',
    category: 'culinary',
    type: 'snack',
    description: {
      id: 'Kue bika khas Tanah Datar — kue berbahan tepung beras dengan santan dan gula yang dipanggang di atas tungku tradisional.',
      en: 'Tanah Datar-style bika cake — rice flour cake with coconut milk and sugar baked on a traditional stove.'
    },
    image: imgTanahdatarBika,
    rating: 4.3,
    reviewCount: 112,
    priceRange: { min: 5000, max: 25000 },
    halal: true,
    tags: ['bika', 'cake', 'traditional', 'tanah-datar'],
    openHours: '08:00 - 18:00',
    address: 'Pasar Batusangkar',
    muslimFriendly: true
  },

  // ==================== KABUPATEN SOLOK ====================
  {
    id: 'solok-kopi-solok-radjo',
    name: 'Kopi Solok Radjo',
    region: 'Kabupaten Solok',
    regionId: 'kabupaten-solok',
    category: 'culinary',
    type: 'beverage',
    description: {
      id: 'Kopi Arabika premium dari Solok dengan cita rasa yang unik — asam buah dan aroma yang khas. Salah satu kopi terbaik Indonesia yang sudah mendunia.',
      en: 'Premium Arabica coffee from Solok with unique flavors — fruity acidity and distinctive aroma. One of Indonesia\'s best coffees that has gone global.'
    },
    image: imgSolokKopiSolokRadjo,
    rating: 4.8,
    reviewCount: 267,
    priceRange: { min: 25000, max: 80000 },
    halal: true,
    tags: ['coffee', 'arabica', 'premium', 'solok'],
    openHours: '08:00 - 21:00',
    address: 'Alahan Panjang, Kabupaten Solok',
    muslimFriendly: true
  },
  {
    id: 'solok-ikan-danau',
    name: 'Olahan Ikan Danau Kembar',
    region: 'Kabupaten Solok',
    regionId: 'kabupaten-solok',
    category: 'culinary',
    type: 'restaurant',
    description: {
      id: 'Berbagai masakan ikan segar dari Danau Diatas dan Danau Dibawah. Ikan bakar, ikan gulai, dan pangek ikan yang lezat.',
      en: 'Various fresh fish dishes from Lake Diatas and Lake Dibawah. Grilled fish, fish curry, and delicious pangek fish.'
    },
    image: imgSolokIkanDanau,
    rating: 4.5,
    reviewCount: 134,
    priceRange: { min: 30000, max: 70000 },
    halal: true,
    tags: ['fish', 'lake', 'fresh', 'grilled'],
    openHours: '10:00 - 21:00',
    address: 'Kawasan Danau Kembar, Alahan Panjang',
    muslimFriendly: true
  },

  // ==================== KABUPATEN PADANG PARIAMAN ====================
  {
    id: 'padpariaman-sala-lauak',
    name: 'Sala Lauak',
    region: 'Kabupaten Padang Pariaman',
    regionId: 'kabupaten-padang-pariaman',
    category: 'culinary',
    type: 'snack',
    description: {
      id: 'Gorengan khas Pariaman berbahan ikan asin yang dihaluskan dan dicampur tepung beras, lalu digoreng. Camilan gurih yang sangat populer.',
      en: 'Pariaman specialty fritter made from pounded salted fish mixed with rice flour, then fried. Very popular savory snack.'
    },
    image: imgPadpariamanSalaLauak,
    rating: 4.5,
    reviewCount: 178,
    priceRange: { min: 2000, max: 10000 },
    halal: true,
    tags: ['sala-lauak', 'snack', 'pariaman', 'fried'],
    openHours: '06:00 - 20:00',
    address: 'Pasar Pariaman',
    muslimFriendly: true
  },
  {
    id: 'padpariaman-nasi-sala',
    name: 'Nasi Sala',
    region: 'Kabupaten Padang Pariaman',
    regionId: 'kabupaten-padang-pariaman',
    category: 'culinary',
    type: 'food-stall',
    description: {
      id: 'Nasi sala adalah nasi yang dimasak bersama rempah-rempah khas lalu disajikan dengan lauk ikan dan sambal. Sarapan khas Pariaman.',
      en: 'Nasi sala is rice cooked with distinctive spices then served with fish side dishes and sambal. Typical Pariaman breakfast.'
    },
    image: imgPadpariamanNasiSala,
    rating: 4.4,
    reviewCount: 134,
    priceRange: { min: 15000, max: 35000 },
    halal: true,
    tags: ['nasi-sala', 'breakfast', 'rice', 'pariaman'],
    openHours: '05:00 - 11:00',
    address: 'Warung-warung di Pariaman',
    muslimFriendly: true
  }
];

export const getCulinaryById = (id) => culinary.find(c => c.id === id);
export const getCulinaryByRegion = (regionId) => culinary.filter(c => c.regionId === regionId);
export const getHalalCulinary = () => culinary.filter(c => c.halal);
export const getFeaturedCulinary = () => culinary.filter(c => c.rating >= 4.6).slice(0, 6);
