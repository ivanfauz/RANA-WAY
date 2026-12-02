import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  id: {
    // Navbar
    nav: {
      explore: 'Jelajahi',
      ranaways: "RANA WAY'S",
      destinations: 'Destinasi',
      hotels: 'Hotel',
      trips: 'Paket Trip',
      events: 'Event',
      planner: 'Trip Planner',
      aiAssistant: 'AI Asisten',
      search: 'Cari destinasi, hotel, kuliner...',
      language: 'Bahasa',
      culinary: 'Kuliner',
      mosques: 'Masjid',
      qibla: 'Kiblat',
      prayerTimes: 'Jadwal Salat',
      muslimFriendly: 'Muslim-Friendly',
      home: 'Beranda',
    },
    // Home
    home: {
      heroTitle: 'Jelajahi Keindahan Sumatera Barat',
      heroSubtitle: 'Temukan destinasi wisata terbaik, kuliner autentik, dan pengalaman budaya Minangkabau yang tak terlupakan',
      heroCTA: 'Mulai Jelajahi',
      heroCTAPlanner: 'Rencanakan Trip',
      featuredDestinations: 'Destinasi Pilihan',
      featuredSubtitle: 'Tempat-tempat terbaik untuk dikunjungi di Sumatera Barat',
      ranaWaysTitle: "RANA WAY'S",
      ranaWaysSubtitle: 'Pilih cara kamu menjelajahi Sumatera Barat',
      smartMapTitle: 'Peta Interaktif Sumatera Barat',
      smartMapSubtitle: '19 Kabupaten/Kota siap untuk dijelajahi',
      weatherTitle: 'Kondisi Cuaca Terkini',
      weatherSubtitle: 'Pantau cuaca sebelum berpergian',
      eventsTitle: 'Event & Festival',
      eventsSubtitle: 'Jangan lewatkan event budaya dan Islam di Sumatera Barat',
      muslimTitle: 'Wisata Muslim-Friendly',
      muslimSubtitle: 'Perjalanan nyaman dengan fasilitas lengkap untuk wisatawan Muslim',
      recommendedTitle: 'Rekomendasi Untuk Kamu',
      recommendedSubtitle: 'Berdasarkan popularitas dan rating terbaik',
      plannerTitle: 'Rencanakan Perjalanan Impianmu',
      plannerSubtitle: 'Buat itinerary personal sesuai minat dan budget kamu',
      plannerCTA: 'Buat Itinerary Sekarang',
      aiTitle: 'AI Travel Assistant',
      aiSubtitle: 'Tanya apa saja tentang wisata Sumatera Barat',
      aiCTA: 'Chat dengan AI',
      viewAll: 'Lihat Semua',
      exploreMap: 'Jelajahi Peta',
    },
    // Categories
    categories: {
      nature: 'Nature Explorer',
      culture: 'Culture Seeker',
      culinary: 'Culinary Hunter',
      shopping: 'Shopping Explorer',
      adventure: 'Adventure Seeker',
      experience: 'Experience Chaser',
      natureDesc: 'Gunung, danau, pantai, air terjun, lembah, geopark, kebun teh',
      cultureDesc: 'Budaya, sejarah, adat, heritage, museum, rumah gadang, tradisi',
      culinaryDesc: 'Makanan khas, restoran, kuliner tradisional, produk pangan lokal',
      shoppingDesc: 'Oleh-oleh, UMKM, kerajinan, pasar, produk lokal Sumatera Barat',
      adventureDesc: 'Hiking, trekking, surfing, rafting, climbing, camping, paralayang',
      experienceDesc: 'Tradisi, workshop, festival, aktivitas budaya, pengalaman lokal',
    },
    // Explore
    explore: {
      title: 'Jelajahi Sumatera Barat',
      subtitle: 'Temukan destinasi berdasarkan minat dan wilayahmu',
      selectCategories: 'Pilih Minat',
      selectCategoriesHint: 'Pilih satu atau lebih kategori untuk mendapatkan rekomendasi daerah',
      recommendedAreas: 'Daerah yang Direkomendasikan',
      allRegions: 'Semua Wilayah',
      filter: 'Filter',
      sortBy: 'Urutkan',
      region: 'Wilayah',
      category: 'Kategori',
      rating: 'Rating',
      price: 'Harga',
    },
    // Booking
    booking: {
      selectRoom: 'Pilih Kamar',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      checkInTime: 'Waktu Check-in',
      checkOutTime: 'Waktu Check-out',
      adults: 'Dewasa',
      kids: 'Anak-anak',
      rooms: 'Jumlah Kamar',
      bookNow: 'Pesan Sekarang',
      bookingSummary: 'Ringkasan Pemesanan',
      confirmBooking: 'Konfirmasi Pemesanan',
      bookingConfirmed: 'Pemesanan Dikonfirmasi',
      bookingId: 'ID Pemesanan',
      totalAmount: 'Total Pembayaran',
      status: 'Status',
      confirmed: 'Terkonfirmasi',
      perNight: 'per malam',
      nights: 'malam',
      totalNights: 'Total Malam',
      guestDetails: 'Detail Tamu',
      roomDetails: 'Detail Kamar',
      cancelBooking: 'Batalkan Pemesanan',
      backToHotel: 'Kembali ke Hotel',
      selectDate: 'Pilih Tanggal',
    },
    // Trip
    trip: {
      selectDate: 'Pilih Tanggal',
      departureTime: 'Waktu Berangkat',
      travelers: 'Jumlah Peserta',
      accommodation: 'Akomodasi',
      transportation: 'Transportasi',
      tourGuide: 'Tour Guide',
      guideIncluded: 'Tour Guide Sudah Termasuk',
      recommendedHotel: 'Hotel Rekomendasi',
      includedHotel: 'Hotel Sudah Termasuk',
      tripType: 'Tipe Trip',
      standard: 'Standard',
      family: 'Keluarga',
      group: 'Grup',
      privateCarMPV: 'Mobil Pribadi / MPV (1–6 orang)',
      van: 'Van / Minibus (Grup)',
      meetAtDestination: 'Langsung ke Titik Temu',
      guideNote: 'Profesional yang memandu dan mendampingi sepanjang perjalanan',
      driverNote: 'Guide berbeda dengan driver. Driver mengemudikan kendaraan.',
      perPerson: 'per orang',
      duration: 'Durasi',
      days: 'hari',
      nights: 'malam',
      itinerary: 'Itinerary',
      activities: 'Aktivitas',
      includes: 'Sudah Termasuk',
      notIncludes: 'Belum Termasuk',
      bookTrip: 'Pesan Trip',
    },
    // Weather
    weather: {
      title: 'Cuaca Sumatera Barat',
      temperature: 'Suhu',
      humidity: 'Kelembapan',
      wind: 'Angin',
      rainProbability: 'Kemungkinan Hujan',
      visibility: 'Jarak Pandang',
      uvIndex: 'Indeks UV',
      feelsLike: 'Terasa Seperti',
      forecast: 'Prakiraan 5 Hari',
      weatherAlert: 'Peringatan Cuaca',
      alternativeDestination: 'Destinasi Alternatif',
      alternativeActivity: 'Aktivitas Alternatif',
      reviewAlternative: 'Lihat Alternatif',
      adjustItinerary: 'Sesuaikan Itinerary',
      outdoorWarning: 'Aktivitas outdoor mungkin terdampak',
      selectRegion: 'Pilih Wilayah',
      currentWeather: 'Cuaca Saat Ini',
    },
    // Muslim
    muslim: {
      mosques: 'Masjid',
      mosqueNearby: 'Masjid Terdekat',
      qibla: 'Kiblat',
      qiblaDirection: 'Arah Kiblat',
      prayerTimes: 'Jadwal Salat',
      halal: 'Halal',
      muslimFriendly: 'Muslim-Friendly',
      fajr: 'Subuh',
      sunrise: 'Terbit',
      dhuhr: 'Dzuhur',
      asr: 'Ashar',
      maghrib: 'Maghrib',
      isha: 'Isya',
      selectRegion: 'Pilih Wilayah',
      qiblaNote: 'Arah kiblat dihitung berdasarkan koordinat wilayah. Gunakan arah utara sebagai acuan.',
      facilities: 'Fasilitas',
      capacity: 'Kapasitas',
      distance: 'Jarak',
      address: 'Alamat',
    },
    // Planner
    planner: {
      title: 'Trip Planner',
      subtitle: 'Buat itinerary perjalanan personalmu ke Sumatera Barat',
      destination: 'Tujuan Wisata',
      budget: 'Budget',
      budgetLow: 'Ekonomis (< Rp 500.000/hari)',
      budgetMedium: 'Menengah (Rp 500.000–1.500.000/hari)',
      budgetHigh: 'Premium (> Rp 1.500.000/hari)',
      days: 'Jumlah Hari',
      adults: 'Dewasa',
      kids: 'Anak-anak',
      interests: 'Minat Wisata',
      accommodation: 'Preferensi Akomodasi',
      transportation: 'Preferensi Transportasi',
      tripDate: 'Tanggal Keberangkatan',
      departureTime: 'Waktu Keberangkatan',
      generateItinerary: 'Buat Itinerary',
      generatingItinerary: 'Membuat itinerary...',
      itinerary: 'Itinerary Perjalanan',
      day: 'Hari',
      morning: 'Pagi',
      afternoon: 'Siang',
      evening: 'Malam',
      addActivity: 'Tambah Aktivitas',
      removeActivity: 'Hapus',
      saveItinerary: 'Simpan Itinerary',
      itinerarySaved: 'Itinerary tersimpan',
      editActivity: 'Edit Aktivitas',
      weatherNote: 'Cuaca dipantau untuk perjalananmu',
    },
    // AI
    ai: {
      title: 'AI Travel Assistant',
      subtitle: 'Asisten perjalanan cerdas untuk Sumatera Barat',
      welcomeMessage: 'Halo! Saya AI Travel Assistant RANA WAY. Saya siap membantu kamu merencanakan perjalanan terbaik ke Sumatera Barat. Tanya apa saja!',
      suggestedPrompts: 'Pertanyaan yang Sering Ditanyakan',
      typeMessage: 'Ketik pertanyaanmu...',
      send: 'Kirim',
      thinking: 'Sedang memproses...',
      prompt1: 'Temukan destinasi alam terbaik',
      prompt2: 'Rekomendasi kuliner halal',
      prompt3: 'Rencanakan trip keluarga',
      prompt4: 'Cari masjid terdekat',
      prompt5: 'Apa yang bisa dilakukan di Padang?',
      prompt6: 'Hotel keluarga di Bukittinggi',
      viewOnMap: 'Lihat di Peta',
      bookNow: 'Pesan Sekarang',
      viewDetails: 'Lihat Detail',
    },
    // Review
    review: {
      title: 'Rating & Ulasan',
      writeReview: 'Tulis Ulasan',
      submitReview: 'Kirim Ulasan',
      yourRating: 'Rating Kamu',
      yourReview: 'Ulasan Kamu',
      reviewSubmitted: 'Ulasan berhasil dikirim!',
      averageRating: 'Rating Rata-rata',
      totalReviews: 'Total Ulasan',
      noReviews: 'Belum ada ulasan. Jadilah yang pertama!',
      reviewPlaceholder: 'Bagikan pengalamanmu...',
      ratingRequired: 'Pilih rating terlebih dahulu',
    },
    // Common
    common: {
      loading: 'Memuat...',
      noResults: 'Tidak ada hasil ditemukan',
      tryAnotherFilter: 'Coba filter lain atau kata kunci berbeda',
      backToTop: 'Kembali ke Atas',
      viewAll: 'Lihat Semua',
      viewDetail: 'Lihat Detail',
      bookNow: 'Pesan Sekarang',
      learnMore: 'Pelajari Lebih',
      close: 'Tutup',
      back: 'Kembali',
      next: 'Selanjutnya',
      confirm: 'Konfirmasi',
      cancel: 'Batal',
      save: 'Simpan',
      edit: 'Edit',
      delete: 'Hapus',
      search: 'Cari',
      filter: 'Filter',
      sortBy: 'Urutkan',
      rating: 'Rating',
      price: 'Harga',
      distance: 'Jarak',
      duration: 'Durasi',
      included: 'Termasuk',
      recommended: 'Direkomendasikan',
      from: 'Mulai dari',
      perNight: 'per malam',
      perPerson: 'per orang',
      nights: 'malam',
      days: 'hari',
      hours: 'jam',
      km: 'km',
      stars: 'bintang',
      seeAll: 'Lihat Semua',
      exploreNow: 'Jelajahi Sekarang',
      planNow: 'Rencanakan Sekarang',
      readMore: 'Baca Selengkapnya',
      showLess: 'Tampilkan Lebih Sedikit',
      region: 'Wilayah',
      category: 'Kategori',
      facilities: 'Fasilitas',
      share: 'Bagikan',
      copy: 'Salin',
      copied: 'Tersalin!',
      or: 'atau',
      and: 'dan',
      all: 'Semua',
      none: 'Tidak Ada',
      yes: 'Ya',
      no: 'Tidak',
    },
    // Errors
    errors: {
      somethingWentWrong: 'Terjadi kesalahan. Silakan coba lagi.',
      tryAgain: 'Coba Lagi',
      fillAllFields: 'Harap lengkapi semua kolom yang diperlukan',
      invalidDate: 'Tanggal tidak valid',
      checkoutBeforeCheckin: 'Tanggal check-out harus setelah check-in',
      minOneNight: 'Minimum menginap 1 malam',
      minOnePerson: 'Minimum 1 orang',
    },
    // Footer
    footer: {
      tagline: 'Your Way to Explore West Sumatra',
      explore: 'Jelajahi',
      muslimFriendly: 'Muslim-Friendly',
      plan: 'Rencanakan',
      copyright: '© 2026 RANA WAY. Hak cipta dilindungi.',
      madeWith: 'Dibuat dengan cinta untuk Sumatera Barat',
    },
    // Search
    search: {
      title: 'Hasil Pencarian',
      destinations: 'Destinasi',
      hotels: 'Hotel',
      culinary: 'Kuliner',
      trips: 'Paket Trip',
      events: 'Event',
      mosques: 'Masjid',
      noResults: 'Tidak ada hasil untuk',
      searchPlaceholder: 'Cari destinasi, hotel, kuliner...',
    },
    // Map
    map: {
      title: 'Peta Sumatera Barat',
      subtitle: '19 Kabupaten/Kota',
      clickRegion: 'Klik wilayah untuk melihat detail',
      exploreRegion: 'Jelajahi Wilayah',
      destinations: 'Destinasi',
      highlights: 'Highlight',
    },
  },

  en: {
    // Navbar
    nav: {
      explore: 'Explore',
      ranaways: "RANA WAY'S",
      destinations: 'Destinations',
      hotels: 'Hotels',
      trips: 'Trip Packages',
      events: 'Events',
      planner: 'Trip Planner',
      aiAssistant: 'AI Assistant',
      search: 'Search destinations, hotels, culinary...',
      language: 'Language',
      culinary: 'Culinary',
      mosques: 'Mosques',
      qibla: 'Qibla',
      prayerTimes: 'Prayer Times',
      muslimFriendly: 'Muslim-Friendly',
      home: 'Home',
    },
    // Home
    home: {
      heroTitle: 'Explore the Beauty of West Sumatra',
      heroSubtitle: 'Discover the best tourist destinations, authentic cuisine, and unforgettable Minangkabau cultural experiences',
      heroCTA: 'Start Exploring',
      heroCTAPlanner: 'Plan a Trip',
      featuredDestinations: 'Featured Destinations',
      featuredSubtitle: 'The best places to visit in West Sumatra',
      ranaWaysTitle: "RANA WAY'S",
      ranaWaysSubtitle: 'Choose how you want to explore West Sumatra',
      smartMapTitle: 'Interactive Map of West Sumatra',
      smartMapSubtitle: '19 Regencies/Cities ready to be explored',
      weatherTitle: 'Current Weather Conditions',
      weatherSubtitle: 'Check the weather before you travel',
      eventsTitle: 'Events & Festivals',
      eventsSubtitle: "Don't miss cultural and Islamic events in West Sumatra",
      muslimTitle: 'Muslim-Friendly Travel',
      muslimSubtitle: 'Comfortable travel with complete facilities for Muslim travelers',
      recommendedTitle: 'Recommended For You',
      recommendedSubtitle: 'Based on popularity and top ratings',
      plannerTitle: 'Plan Your Dream Journey',
      plannerSubtitle: 'Create a personalized itinerary based on your interests and budget',
      plannerCTA: 'Create Itinerary Now',
      aiTitle: 'AI Travel Assistant',
      aiSubtitle: 'Ask anything about West Sumatra tourism',
      aiCTA: 'Chat with AI',
      viewAll: 'View All',
      exploreMap: 'Explore Map',
    },
    // Categories
    categories: {
      nature: 'Nature Explorer',
      culture: 'Culture Seeker',
      culinary: 'Culinary Hunter',
      shopping: 'Shopping Explorer',
      adventure: 'Adventure Seeker',
      experience: 'Experience Chaser',
      natureDesc: 'Mountains, lakes, beaches, waterfalls, valleys, geopark, tea gardens',
      cultureDesc: 'Culture, history, customs, heritage, museums, rumah gadang, traditions',
      culinaryDesc: 'Local food, restaurants, traditional cuisine, local food products',
      shoppingDesc: 'Souvenirs, local crafts, traditional markets, local West Sumatra products',
      adventureDesc: 'Hiking, trekking, surfing, rafting, climbing, camping, paragliding',
      experienceDesc: 'Traditions, workshops, festivals, cultural activities, local experiences',
    },
    // Explore
    explore: {
      title: 'Explore West Sumatra',
      subtitle: 'Find destinations based on your interests and region',
      selectCategories: 'Select Interests',
      selectCategoriesHint: 'Choose one or more categories to get area recommendations',
      recommendedAreas: 'Recommended Areas',
      allRegions: 'All Regions',
      filter: 'Filter',
      sortBy: 'Sort By',
      region: 'Region',
      category: 'Category',
      rating: 'Rating',
      price: 'Price',
    },
    // Booking
    booking: {
      selectRoom: 'Select Room',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      checkInTime: 'Check-in Time',
      checkOutTime: 'Check-out Time',
      adults: 'Adults',
      kids: 'Children',
      rooms: 'Number of Rooms',
      bookNow: 'Book Now',
      bookingSummary: 'Booking Summary',
      confirmBooking: 'Confirm Booking',
      bookingConfirmed: 'Booking Confirmed',
      bookingId: 'Booking ID',
      totalAmount: 'Total Amount',
      status: 'Status',
      confirmed: 'Confirmed',
      perNight: 'per night',
      nights: 'nights',
      totalNights: 'Total Nights',
      guestDetails: 'Guest Details',
      roomDetails: 'Room Details',
      cancelBooking: 'Cancel Booking',
      backToHotel: 'Back to Hotel',
      selectDate: 'Select Date',
    },
    // Trip
    trip: {
      selectDate: 'Select Date',
      departureTime: 'Departure Time',
      travelers: 'Number of Travelers',
      accommodation: 'Accommodation',
      transportation: 'Transportation',
      tourGuide: 'Tour Guide',
      guideIncluded: 'Tour Guide Included',
      recommendedHotel: 'Recommended Hotel',
      includedHotel: 'Hotel Included',
      tripType: 'Trip Type',
      standard: 'Standard',
      family: 'Family',
      group: 'Group',
      privateCarMPV: 'Private Car / MPV (1–6 persons)',
      van: 'Van / Minibus (Group)',
      meetAtDestination: 'Meet at Destination',
      guideNote: 'A professional who guides and accompanies throughout the journey',
      driverNote: 'Guide is different from driver. Driver operates the vehicle.',
      perPerson: 'per person',
      duration: 'Duration',
      days: 'days',
      nights: 'nights',
      itinerary: 'Itinerary',
      activities: 'Activities',
      includes: 'Included',
      notIncludes: 'Not Included',
      bookTrip: 'Book Trip',
    },
    // Weather
    weather: {
      title: 'West Sumatra Weather',
      temperature: 'Temperature',
      humidity: 'Humidity',
      wind: 'Wind',
      rainProbability: 'Rain Probability',
      visibility: 'Visibility',
      uvIndex: 'UV Index',
      feelsLike: 'Feels Like',
      forecast: '5-Day Forecast',
      weatherAlert: 'Weather Alert',
      alternativeDestination: 'Alternative Destination',
      alternativeActivity: 'Alternative Activity',
      reviewAlternative: 'Review Alternatives',
      adjustItinerary: 'Adjust Itinerary',
      outdoorWarning: 'Outdoor activities may be affected',
      selectRegion: 'Select Region',
      currentWeather: 'Current Weather',
    },
    // Muslim
    muslim: {
      mosques: 'Mosques',
      mosqueNearby: 'Nearby Mosques',
      qibla: 'Qibla',
      qiblaDirection: 'Qibla Direction',
      prayerTimes: 'Prayer Times',
      halal: 'Halal',
      muslimFriendly: 'Muslim-Friendly',
      fajr: 'Fajr',
      sunrise: 'Sunrise',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
      selectRegion: 'Select Region',
      qiblaNote: 'Qibla direction is calculated from regional coordinates. Use true north as your reference.',
      facilities: 'Facilities',
      capacity: 'Capacity',
      distance: 'Distance',
      address: 'Address',
    },
    // Planner
    planner: {
      title: 'Trip Planner',
      subtitle: 'Create your personalized West Sumatra travel itinerary',
      destination: 'Travel Destination',
      budget: 'Budget',
      budgetLow: 'Economy (< IDR 500,000/day)',
      budgetMedium: 'Mid-range (IDR 500,000–1,500,000/day)',
      budgetHigh: 'Premium (> IDR 1,500,000/day)',
      days: 'Number of Days',
      adults: 'Adults',
      kids: 'Children',
      interests: 'Travel Interests',
      accommodation: 'Accommodation Preference',
      transportation: 'Transportation Preference',
      tripDate: 'Departure Date',
      departureTime: 'Departure Time',
      generateItinerary: 'Generate Itinerary',
      generatingItinerary: 'Generating itinerary...',
      itinerary: 'Travel Itinerary',
      day: 'Day',
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      addActivity: 'Add Activity',
      removeActivity: 'Remove',
      saveItinerary: 'Save Itinerary',
      itinerarySaved: 'Itinerary saved',
      editActivity: 'Edit Activity',
      weatherNote: 'Weather is monitored for your trip',
    },
    // AI
    ai: {
      title: 'AI Travel Assistant',
      subtitle: 'Smart travel assistant for West Sumatra',
      welcomeMessage: "Hello! I'm RANA WAY's AI Travel Assistant. I'm ready to help you plan the best trip to West Sumatra. Ask me anything!",
      suggestedPrompts: 'Frequently Asked Questions',
      typeMessage: 'Type your question...',
      send: 'Send',
      thinking: 'Processing...',
      prompt1: 'Find the best nature destinations',
      prompt2: 'Halal food recommendations',
      prompt3: 'Plan a family trip',
      prompt4: 'Find a nearby mosque',
      prompt5: 'What can I do in Padang?',
      prompt6: 'Family hotel in Bukittinggi',
      viewOnMap: 'View on Map',
      bookNow: 'Book Now',
      viewDetails: 'View Details',
    },
    // Review
    review: {
      title: 'Ratings & Reviews',
      writeReview: 'Write a Review',
      submitReview: 'Submit Review',
      yourRating: 'Your Rating',
      yourReview: 'Your Review',
      reviewSubmitted: 'Review submitted successfully!',
      averageRating: 'Average Rating',
      totalReviews: 'Total Reviews',
      noReviews: 'No reviews yet. Be the first!',
      reviewPlaceholder: 'Share your experience...',
      ratingRequired: 'Please select a rating first',
    },
    // Common
    common: {
      loading: 'Loading...',
      noResults: 'No results found',
      tryAnotherFilter: 'Try another filter or different keyword',
      backToTop: 'Back to Top',
      viewAll: 'View All',
      viewDetail: 'View Details',
      bookNow: 'Book Now',
      learnMore: 'Learn More',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      confirm: 'Confirm',
      cancel: 'Cancel',
      save: 'Save',
      edit: 'Edit',
      delete: 'Delete',
      search: 'Search',
      filter: 'Filter',
      sortBy: 'Sort By',
      rating: 'Rating',
      price: 'Price',
      distance: 'Distance',
      duration: 'Duration',
      included: 'Included',
      recommended: 'Recommended',
      from: 'From',
      perNight: 'per night',
      perPerson: 'per person',
      nights: 'nights',
      days: 'days',
      hours: 'hours',
      km: 'km',
      stars: 'stars',
      seeAll: 'See All',
      exploreNow: 'Explore Now',
      planNow: 'Plan Now',
      readMore: 'Read More',
      showLess: 'Show Less',
      region: 'Region',
      category: 'Category',
      facilities: 'Facilities',
      share: 'Share',
      copy: 'Copy',
      copied: 'Copied!',
      or: 'or',
      and: 'and',
      all: 'All',
      none: 'None',
      yes: 'Yes',
      no: 'No',
    },
    // Errors
    errors: {
      somethingWentWrong: 'Something went wrong. Please try again.',
      tryAgain: 'Try Again',
      fillAllFields: 'Please fill in all required fields',
      invalidDate: 'Invalid date',
      checkoutBeforeCheckin: 'Check-out date must be after check-in',
      minOneNight: 'Minimum stay is 1 night',
      minOnePerson: 'Minimum 1 person',
    },
    // Footer
    footer: {
      tagline: 'Your Way to Explore West Sumatra',
      explore: 'Explore',
      muslimFriendly: 'Muslim-Friendly',
      plan: 'Plan',
      copyright: '© 2026 RANA WAY. All rights reserved.',
      madeWith: 'Made with love for West Sumatra',
    },
    // Search
    search: {
      title: 'Search Results',
      destinations: 'Destinations',
      hotels: 'Hotels',
      culinary: 'Culinary',
      trips: 'Trip Packages',
      events: 'Events',
      mosques: 'Mosques',
      noResults: 'No results for',
      searchPlaceholder: 'Search destinations, hotels, culinary...',
    },
    // Map
    map: {
      title: 'Map of West Sumatra',
      subtitle: '19 Regencies/Cities',
      clickRegion: 'Click a region to view details',
      exploreRegion: 'Explore Region',
      destinations: 'Destinations',
      highlights: 'Highlights',
    },
  }
};

const LanguageContext = createContext(null);

const LANGUAGE_STORAGE_KEY = 'ranaWayLanguage';

const readStoredLanguage = () => {
  // 1. URL query wins (?lang=en) — shareable language links
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'id') return q;
  } catch { /* noop */ }
  // 2. Saved preference
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored === 'en' || stored === 'id' ? stored : 'id';
  } catch {
    return 'id';
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(readStoredLanguage);

  // Persist choice + keep <html lang> and <title> in sync (WCAG 3.1.1)
  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.lang = language;
    const baseTitle = language === 'id'
      ? 'RANA WAY — Cara Kamu Jelajahi Sumatera Barat'
      : 'RANA WAY — Your Way to Explore West Sumatra';
    if (document.title === '' || document.title.startsWith('RANA WAY')) {
      document.title = baseTitle;
    }
  }, [language]);

  // React to ?lang= changes made without reload (e.g. back/forward navigation)
  useEffect(() => {
    const onPopState = () => {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'id') setLanguage(q);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'id' ? 'en' : 'id');
  };

  const t = (section, key) => {
    if (!translations[language]) return key;
    if (!translations[language][section]) return key;
    return translations[language][section][key] || key;
  };

  const tObj = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[language] || obj.id || obj.en || '';
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tObj, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

export default LanguageContext;
