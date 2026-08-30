import imgBukittinggiFamilyEscape from '../assets/gambar/Kota Bukittinggi/Jam Gadang.jpg';
import imgPadangAdventureExplorer from '../assets/gambar/Kota Padang/Pantai Padang.jpg';
import imgHarauNatureExpedition from '../assets/gambar/Kab. Limah Puluh Kota/Lembah Harau.jpg';
import imgMandehMarineParadise from '../assets/gambar/Kab. Pesisir Selatan/Kawasan Mandeh.jpg';
import imgWestSumatraGrandTour from '../assets/gambar/PaketTrip/Grand Tour Sumatera Barat_.jpg';
export const trips = [
  // ==================== TRIP DEMO: BUKITTINGGI FAMILY ====================
  {
    id: 'bukittinggi-family-escape',
    name: { id: 'Petualangan Keluarga Bukittinggi', en: 'Bukittinggi Family Escape' },
    region: 'Kota Bukittinggi',
    regionId: 'kota-bukittinggi',
    type: 'family',
    duration: 3,
    nights: 2,
    description: {
      id: 'Paket perjalanan keluarga yang sempurna di Kota Bukittinggi. Jelajahi Jam Gadang, Ngarai Sianok, kuliner legendaris, dan nikmati pengalaman budaya Minangkabau yang tak terlupakan.',
      en: 'Perfect family trip package in Bukittinggi city. Explore Jam Gadang, Sianok Canyon, legendary cuisine, and enjoy unforgettable Minangkabau cultural experiences.'
    },
    image: imgBukittinggiFamilyEscape,
    rating: 4.8,
    reviewCount: 156,
    price: { standard: 1500000, family: 2800000, group: 1200000 },
    guideIncluded: true,
    includedHotel: 'grand-rocky-bukittinggi',
    recommendedHotels: ['grand-rocky-bukittinggi', 'novotel-bukittinggi', 'campago-resort-bukittinggi'],
    activities: [
      { id: 'bukittinggi-jam-gadang', name: 'Jam Gadang', category: 'culture' },
      { id: 'bukittinggi-ngarai-sianok', name: 'Ngarai Sianok', category: 'nature' },
      { id: 'bukittinggi-fort-de-kock', name: 'Fort de Kock', category: 'culture' },
      { id: 'bukittinggi-nasi-kapau', name: 'Nasi Kapau', category: 'culinary' }
    ],
    itinerary: [
      {
        day: 1,
        title: { id: 'Tiba & Eksplorasi Kota', en: 'Arrival & City Exploration' },
        activities: [
          {
            time: '10:00',
            name: { id: 'Tiba di Bukittinggi', en: 'Arrival in Bukittinggi' },
            description: { id: 'Check-in hotel dan istirahat', en: 'Check-in hotel and rest' },
            type: 'accommodation',
            duration: '2 jam'
          },
          {
            time: '13:00',
            name: { id: 'Makan Siang â€” Nasi Kapau', en: 'Lunch â€” Nasi Kapau' },
            description: { id: 'Makan siang di Los Lambuang, Pasar Atas', en: 'Lunch at Los Lambuang, Pasar Atas' },
            type: 'culinary',
            duration: '1 jam',
            culinaryId: 'bukittinggi-nasi-kapau'
          },
          {
            time: '14:30',
            name: { id: 'Jam Gadang', en: 'Jam Gadang' },
            description: { id: 'Kunjungi ikon Sumatera Barat', en: 'Visit the icon of West Sumatra' },
            type: 'sightseeing',
            duration: '1.5 jam',
            destinationId: 'bukittinggi-jam-gadang'
          },
          {
            time: '16:00',
            name: { id: 'Fort de Kock', en: 'Fort de Kock' },
            description: { id: 'Benteng bersejarah Belanda', en: 'Historic Dutch fort' },
            type: 'sightseeing',
            duration: '2 jam',
            destinationId: 'bukittinggi-fort-de-kock'
          },
          {
            time: '19:00',
            name: { id: 'Makan Malam & Pisang Kapik', en: 'Dinner & Pisang Kapik' },
            description: { id: 'Makan malam di kawasan Pasar Atas', en: 'Dinner in Pasar Atas area' },
            type: 'culinary',
            duration: '1.5 jam'
          }
        ]
      },
      {
        day: 2,
        title: { id: 'Ngarai Sianok & Budaya', en: 'Sianok Canyon & Culture' },
        activities: [
          {
            time: '07:00',
            name: { id: 'Sarapan di Hotel', en: 'Hotel Breakfast' },
            description: { id: 'Sarapan pagi dengan menu halal', en: 'Morning breakfast with halal menu' },
            type: 'culinary',
            duration: '1 jam'
          },
          {
            time: '08:30',
            name: { id: 'Ngarai Sianok', en: 'Sianok Canyon' },
            description: { id: 'Trekking dan menikmati pemandangan ngarai', en: 'Trekking and enjoying canyon views' },
            type: 'nature',
            duration: '3 jam',
            destinationId: 'bukittinggi-ngarai-sianok'
          },
          {
            time: '13:00',
            name: { id: 'Makan Siang', en: 'Lunch' },
            description: { id: 'Makan siang dengan menu lokal', en: 'Lunch with local menu' },
            type: 'culinary',
            duration: '1 jam'
          },
          {
            time: '14:30',
            name: { id: 'Janjang 40 & Kota Tua', en: 'Janjang 40 & Old Town' },
            description: { id: 'Jelajahi kawasan heritage Bukittinggi', en: 'Explore Bukittinggi heritage area' },
            type: 'culture',
            duration: '2 jam',
            destinationId: 'bukittinggi-janjang-40'
          },
          {
            time: '17:00',
            name: { id: 'Belanja Oleh-oleh', en: 'Souvenir Shopping' },
            description: { id: 'Belanja oleh-oleh khas Bukittinggi di Aur Kuning', en: 'Buy Bukittinggi souvenirs at Aur Kuning' },
            type: 'shopping',
            duration: '2 jam'
          },
          {
            time: '20:00',
            name: { id: 'Makan Malam', en: 'Dinner' },
            description: { id: 'Makan malam di restoran halal', en: 'Dinner at halal restaurant' },
            type: 'culinary',
            duration: '1 jam'
          }
        ]
      },
      {
        day: 3,
        title: { id: 'Pagi Terakhir & Kepulangan', en: 'Last Morning & Departure' },
        activities: [
          {
            time: '07:00',
            name: { id: 'Sarapan & Check-out', en: 'Breakfast & Check-out' },
            description: { id: 'Sarapan terakhir dan check-out hotel', en: 'Last breakfast and hotel check-out' },
            type: 'culinary',
            duration: '1.5 jam'
          },
          {
            time: '09:00',
            name: { id: 'Pasar Atas', en: 'Upper Market' },
            description: { id: 'Belanja terakhir di Pasar Atas', en: 'Last shopping at Pasar Atas' },
            type: 'shopping',
            duration: '2 jam'
          },
          {
            time: '11:30',
            name: { id: 'Perjalanan Pulang', en: 'Departure' },
            description: { id: 'Transfer ke bandara atau terminal', en: 'Transfer to airport or terminal' },
            type: 'transport',
            duration: ''
          }
        ]
      }
    ],
    tags: ['family', 'culture', 'culinary', 'bukittinggi'],
    weatherAlert: false,
    // Demo weather alert scenario
    weatherScenario: {
      hasAlert: true,
      condition: 'rainy',
      rainProbability: 85,
      affectedActivities: ['bukittinggi-ngarai-sianok'],
      alternatives: [
        { id: 'bukittinggi-jam-gadang', type: 'destination', name: { id: 'Jam Gadang (Indoor area)', en: 'Jam Gadang (Indoor area)' } },
        { id: 'bukittinggi-fort-de-kock', type: 'destination', name: { id: 'Museum di Fort de Kock', en: 'Museum at Fort de Kock' } },
        { id: 'sawahlunto-museum-kereta-api', type: 'destination', name: { id: 'Museum Kereta Api Sawahlunto', en: 'Sawahlunto Railway Museum' } },
        { id: 'padpanjang-pdikm', type: 'destination', name: { id: 'PDIKM Padang Panjang', en: 'PDIKM Padang Panjang' } },
        { id: 'bukittinggi-nasi-kapau', type: 'culinary', name: { id: 'Wisata Kuliner Nasi Kapau', en: 'Nasi Kapau Culinary Tour' } }
      ]
    }
  },

  // ==================== TRIP: PADANG ADVENTURE ====================
  {
    id: 'padang-adventure-explorer',
    name: { id: 'Petualangan Padang', en: 'Padang Adventure Explorer' },
    region: 'Kota Padang',
    regionId: 'kota-padang',
    type: 'standard',
    duration: 2,
    nights: 1,
    description: {
      id: 'Jelajahi keindahan alam dan warisan budaya Kota Padang dalam dua hari penuh petualangan.',
      en: 'Explore the natural beauty and cultural heritage of Padang city in two full days of adventure.'
    },
    image: imgPadangAdventureExplorer,
    rating: 4.6,
    reviewCount: 98,
    price: { standard: 800000, family: 1500000, group: 650000 },
    guideIncluded: true,
    includedHotel: null,
    recommendedHotels: [],
    activities: [
      { id: 'padang-pantai-padang', name: 'Pantai Padang', category: 'nature' },
      { id: 'padang-gunung-padang', name: 'Gunung Padang', category: 'adventure' },
      { id: 'padang-pulau-pasumpahan', name: 'Pulau Pasumpahan', category: 'nature' },
      { id: 'padang-jembatan-siti-nurbaya', name: 'Jembatan Siti Nurbaya', category: 'culture' }
    ],
    itinerary: [
      {
        day: 1,
        title: { id: 'Wisata Alam Padang', en: 'Padang Nature Tour' },
        activities: [
          { time: '08:00', name: { id: 'Trekking Gunung Padang', en: 'Gunung Padang Trekking' }, description: { id: 'Trekking pagi hari di hutan lindung', en: 'Morning trekking in protected forest' }, type: 'adventure', duration: '3 jam', destinationId: 'padang-gunung-padang' },
          { time: '12:00', name: { id: 'Makan Siang â€” Soto Garuda', en: 'Lunch â€” Soto Garuda' }, description: { id: 'Makan siang legendaris Padang', en: 'Legendary Padang lunch' }, type: 'culinary', duration: '1 jam', culinaryId: 'padang-soto-garuda' },
          { time: '14:00', name: { id: 'Wisata Pulau', en: 'Island Tour' }, description: { id: 'Island hopping ke Pulau Pasumpahan', en: 'Island hopping to Pulau Pasumpahan' }, type: 'nature', duration: '4 jam', destinationId: 'padang-pulau-pasumpahan' },
          { time: '19:00', name: { id: 'Sunset & Sate KMS', en: 'Sunset & Sate KMS' }, description: { id: 'Sunset di Pantai Padang dan Sate KMS', en: 'Sunset at Pantai Padang and Sate KMS' }, type: 'experience', duration: '2 jam' }
        ]
      },
      {
        day: 2,
        title: { id: 'Heritage & Kuliner', en: 'Heritage & Culinary' },
        activities: [
          { time: '09:00', name: { id: 'Kota Tua Padang', en: 'Old Town Padang' }, description: { id: 'Heritage walk kawasan kota tua', en: 'Heritage walk in old town area' }, type: 'culture', duration: '2 jam', destinationId: 'padang-kota-tua' },
          { time: '12:00', name: { id: 'Makan Siang â€” Pagi Sore', en: 'Lunch â€” Pagi Sore' }, description: { id: 'Makan siang di RM Pagi Sore', en: 'Lunch at Pagi Sore restaurant' }, type: 'culinary', duration: '1 jam', culinaryId: 'padang-pagi-sore' },
          { time: '15:00', name: { id: 'Jembatan Siti Nurbaya', en: 'Siti Nurbaya Bridge' }, description: { id: 'Kunjungi landmark ikonik Padang', en: 'Visit Padang\'s iconic landmark' }, type: 'culture', duration: '1.5 jam', destinationId: 'padang-jembatan-siti-nurbaya' },
          { time: '17:30', name: { id: 'Kepulangan', en: 'Departure' }, description: { id: 'Transfer ke bandara', en: 'Transfer to airport' }, type: 'transport', duration: '' }
        ]
      }
    ],
    tags: ['adventure', 'culture', 'culinary', 'padang'],
    weatherScenario: { hasAlert: false }
  },

  // ==================== TRIP: HARAU VALLEY ====================
  {
    id: 'harau-nature-expedition',
    name: { id: 'Ekspedisi Lembah Harau', en: 'Harau Valley Nature Expedition' },
    region: 'Kabupaten Lima Puluh Kota',
    regionId: 'kabupaten-lima-puluh-kota',
    type: 'adventure',
    duration: 2,
    nights: 1,
    description: {
      id: 'Petualangan alam di Lembah Harau yang spektakuler â€” tebing granit, air terjun, dan camping di tengah keindahan alam.',
      en: 'Nature adventure in the spectacular Harau Valley â€” granite cliffs, waterfalls, and camping amidst natural beauty.'
    },
    image: imgHarauNatureExpedition,
    rating: 4.9,
    reviewCount: 213,
    price: { standard: 950000, family: 1800000, group: 750000 },
    guideIncluded: true,
    includedHotel: 'bobocabin-harau',
    recommendedHotels: ['bobocabin-harau'],
    activities: [
      { id: 'limapuluh-lembah-harau', name: 'Lembah Harau', category: 'nature' },
      { id: 'limapuluh-kelok-9', name: 'Kelok 9', category: 'nature' }
    ],
    itinerary: [
      {
        day: 1,
        title: { id: 'Tiba & Jelajah Lembah', en: 'Arrival & Valley Exploration' },
        activities: [
          { time: '09:00', name: { id: 'Tiba di Harau', en: 'Arrival at Harau' }, description: { id: 'Check-in Bobocabin', en: 'Check-in at Bobocabin' }, type: 'accommodation', duration: '1 jam' },
          { time: '10:30', name: { id: 'Trekking Lembah Harau', en: 'Harau Valley Trekking' }, description: { id: 'Trekking menyusuri lembah dan air terjun', en: 'Trekking through the valley and waterfalls' }, type: 'adventure', duration: '4 jam', destinationId: 'limapuluh-lembah-harau' },
          { time: '15:30', name: { id: 'Panjat Tebing', en: 'Rock Climbing' }, description: { id: 'Aktivitas panjat tebing di tebing granit', en: 'Rock climbing on granite cliffs' }, type: 'adventure', duration: '2 jam' },
          { time: '19:00', name: { id: 'BBQ & Campfire', en: 'BBQ & Campfire' }, description: { id: 'Makan malam BBQ di bawah bintang', en: 'BBQ dinner under the stars' }, type: 'culinary', duration: '2 jam' }
        ]
      },
      {
        day: 2,
        title: { id: 'Kelok 9 & Kepulangan', en: 'Kelok 9 & Departure' },
        activities: [
          { time: '07:00', name: { id: 'Sarapan & Check-out', en: 'Breakfast & Check-out' }, description: { id: 'Sarapan dan check-out', en: 'Breakfast and check-out' }, type: 'culinary', duration: '1 jam' },
          { time: '09:00', name: { id: 'Kelok 9', en: 'Kelok 9' }, description: { id: 'Kunjungi jembatan ikonik Kelok 9', en: 'Visit the iconic Kelok 9 bridge' }, type: 'sightseeing', duration: '1.5 jam', destinationId: 'limapuluh-kelok-9' },
          { time: '11:00', name: { id: 'Kepulangan', en: 'Departure' }, description: { id: 'Perjalanan kembali', en: 'Return journey' }, type: 'transport', duration: '' }
        ]
      }
    ],
    tags: ['adventure', 'nature', 'camping', 'trekking', 'harau'],
    weatherScenario: { hasAlert: false }
  },

  // ==================== TRIP: WEST SUMATRA GRAND TOUR ====================
  {
    id: 'west-sumatra-grand-tour',
    name: { id: 'Grand Tour Sumatera Barat', en: 'West Sumatra Grand Tour' },
    region: 'Sumatera Barat',
    regionId: null,
    type: 'group',
    duration: 5,
    nights: 4,
    description: {
      id: 'Tur komprehensif Sumatera Barat â€” dari Padang ke Bukittinggi, Tanah Datar, Agam, dan Lima Puluh Kota dalam satu perjalanan epik.',
      en: 'Comprehensive tour of West Sumatra â€” from Padang to Bukittinggi, Tanah Datar, Agam, and Lima Puluh Kota in one epic journey.'
    },
    image: imgWestSumatraGrandTour,
    rating: 4.8,
    reviewCount: 178,
    price: { standard: 3500000, family: 6500000, group: 2800000 },
    guideIncluded: true,
    includedHotel: null,
    recommendedHotels: ['grand-rocky-bukittinggi', 'emersia-hotel-tanah-datar', 'nuansa-maninjau-resort'],
    activities: [
      { id: 'padang-pantai-padang', name: 'Pantai Padang', category: 'nature' },
      { id: 'bukittinggi-jam-gadang', name: 'Jam Gadang', category: 'culture' },
      { id: 'tanahdatar-istano-pagaruyung', name: 'Istano Pagaruyung', category: 'culture' },
      { id: 'agam-danau-maninjau', name: 'Danau Maninjau', category: 'nature' },
      { id: 'limapuluh-lembah-harau', name: 'Lembah Harau', category: 'nature' }
    ],
    itinerary: [
      { day: 1, title: { id: 'Padang', en: 'Padang' }, activities: [{ time: '10:00', name: { id: 'Tiba di Padang', en: 'Arrive in Padang' }, description: { id: 'Check-in dan orientasi kota', en: 'Check-in and city orientation' }, type: 'accommodation', duration: '2 jam' }, { time: '14:00', name: { id: 'Pantai Padang', en: 'Pantai Padang' }, description: { id: 'Nikmati pantai dan sunset', en: 'Enjoy beach and sunset' }, type: 'nature', duration: '3 jam', destinationId: 'padang-pantai-padang' }] },
      { day: 2, title: { id: 'Padang â†’ Bukittinggi', en: 'Padang â†’ Bukittinggi' }, activities: [{ time: '09:00', name: { id: 'Perjalanan ke Bukittinggi', en: 'Journey to Bukittinggi' }, description: { id: 'Drive 2 jam', en: '2-hour drive' }, type: 'transport', duration: '2 jam' }, { time: '12:00', name: { id: 'Jam Gadang & Kota Bukittinggi', en: 'Jam Gadang & Bukittinggi City' }, description: { id: 'Jelajahi ikon Sumatera Barat', en: 'Explore West Sumatra icons' }, type: 'culture', duration: '4 jam', destinationId: 'bukittinggi-jam-gadang' }] },
      { day: 3, title: { id: 'Tanah Datar', en: 'Tanah Datar' }, activities: [{ time: '09:00', name: { id: 'Istano Pagaruyung', en: 'Istano Pagaruyung' }, description: { id: 'Pusat kebudayaan Minangkabau', en: 'Minangkabau cultural center' }, type: 'culture', duration: '3 jam', destinationId: 'tanahdatar-istano-pagaruyung' }, { time: '14:00', name: { id: 'Nagari Pariangan', en: 'Nagari Pariangan' }, description: { id: 'Desa terindah di dunia', en: 'One of world\'s most beautiful villages' }, type: 'culture', duration: '2 jam', destinationId: 'tanahdatar-nagari-pariangan' }] },
      { day: 4, title: { id: 'Danau Maninjau', en: 'Lake Maninjau' }, activities: [{ time: '09:00', name: { id: 'Danau Maninjau & Kelok 44', en: 'Lake Maninjau & Kelok 44' }, description: { id: 'Danau vulkanik dan jalan berkelok legendaris', en: 'Volcanic lake and legendary winding road' }, type: 'nature', duration: '5 jam', destinationId: 'agam-danau-maninjau' }] },
      { day: 5, title: { id: 'Lembah Harau & Kepulangan', en: 'Harau Valley & Departure' }, activities: [{ time: '08:00', name: { id: 'Lembah Harau', en: 'Harau Valley' }, description: { id: 'Keindahan terakhir â€” Lembah Harau', en: 'Final beauty â€” Harau Valley' }, type: 'nature', duration: '3 jam', destinationId: 'limapuluh-lembah-harau' }, { time: '14:00', name: { id: 'Kepulangan', en: 'Departure' }, description: { id: 'Perjalanan kembali ke Padang', en: 'Return to Padang' }, type: 'transport', duration: '3 jam' }] }
    ],
    tags: ['grand-tour', 'comprehensive', 'culture', 'nature', 'multi-region'],
    weatherScenario: { hasAlert: false }
  },

  // ==================== TRIP: MANDEH MARINE ====================
  {
    id: 'mandeh-marine-paradise',
    name: { id: 'Surga Bahari Mandeh', en: 'Mandeh Marine Paradise' },
    region: 'Kabupaten Pesisir Selatan',
    regionId: 'kabupaten-pesisir-selatan',
    type: 'standard',
    duration: 2,
    nights: 1,
    description: {
      id: 'Jelajahi "Raja Ampat"-nya Sumatera Barat. Island hopping, snorkeling, dan menikmati keindahan Kawasan Mandeh yang spektakuler.',
      en: 'Explore the "Raja Ampat" of West Sumatra. Island hopping, snorkeling, and enjoying the spectacular Mandeh Area beauty.'
    },
    image: imgMandehMarineParadise,
    rating: 4.9,
    reviewCount: 234,
    price: { standard: 1200000, family: 2200000, group: 950000 },
    guideIncluded: true,
    includedHotel: 'labuan-sunday-resort',
    recommendedHotels: ['labuan-sunday-resort'],
    activities: [
      { id: 'pesselatan-kawasan-mandeh', name: 'Kawasan Mandeh', category: 'nature' },
      { id: 'pesselatan-pantai-carocok', name: 'Pantai Carocok Painan', category: 'nature' }
    ],
    itinerary: [
      { day: 1, title: { id: 'Island Hopping & Snorkeling', en: 'Island Hopping & Snorkeling' }, activities: [{ time: '08:00', name: { id: 'Berangkat ke Mandeh', en: 'Depart to Mandeh' }, description: { id: 'Perjalanan dari Padang ke Mandeh', en: 'Journey from Padang to Mandeh' }, type: 'transport', duration: '2 jam' }, { time: '10:00', name: { id: 'Island Hopping', en: 'Island Hopping' }, description: { id: 'Keliling pulau-pulau di Kawasan Mandeh', en: 'Tour the islands in Mandeh Area' }, type: 'nature', duration: '5 jam', destinationId: 'pesselatan-kawasan-mandeh' }, { time: '16:00', name: { id: 'Check-in Resort', en: 'Check-in Resort' }, description: { id: 'Check-in Labuan Sunday Resort', en: 'Check-in Labuan Sunday Resort' }, type: 'accommodation', duration: '1 jam' }, { time: '19:00', name: { id: 'Seafood Dinner', en: 'Seafood Dinner' }, description: { id: 'Makan malam seafood segar', en: 'Fresh seafood dinner' }, type: 'culinary', duration: '1.5 jam' }] },
      { day: 2, title: { id: 'Pantai Carocok & Kepulangan', en: 'Carocok Beach & Departure' }, activities: [{ time: '08:00', name: { id: 'Pantai Carocok Painan', en: 'Carocok Painan Beach' }, description: { id: 'Nikmati pantai sebelum kepulangan', en: 'Enjoy the beach before departure' }, type: 'nature', duration: '2 jam', destinationId: 'pesselatan-pantai-carocok' }, { time: '11:00', name: { id: 'Kepulangan ke Padang', en: 'Return to Padang' }, description: { id: 'Perjalanan kembali', en: 'Return journey' }, type: 'transport', duration: '2 jam' }] }
    ],
    tags: ['marine', 'island', 'snorkeling', 'mandeh', 'beach'],
    weatherScenario: { hasAlert: false }
  }
];

export const getTripById = (id) => trips.find(t => t.id === id);
export const getTripsByRegion = (regionId) => trips.filter(t => t.regionId === regionId);
export const getTripsByType = (type) => trips.filter(t => t.type === type);
export const getFeaturedTrips = () => trips.slice(0, 4);
