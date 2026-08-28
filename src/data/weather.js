export const weatherData = [
  {
    regionId: 'kota-padang',
    region: 'Kota Padang',
    temperature: 31,
    feelsLike: 34,
    condition: 'partly-cloudy',
    conditionLabel: { id: 'Berawan Sebagian', en: 'Partly Cloudy' },
    humidity: 72,
    windSpeed: 18,
    windDirection: 'SW',
    rainProbability: 30,
    visibility: 10,
    uvIndex: 7,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'partly-cloudy', high: 32, low: 25, rainProbability: 30 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 33, low: 26, rainProbability: 15 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'rainy', high: 28, low: 24, rainProbability: 75 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'cloudy', high: 29, low: 23, rainProbability: 45 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'sunny', high: 32, low: 25, rainProbability: 20 }
    ],
    prayerTimes: {
      fajr: '05:02',
      sunrise: '06:15',
      dhuhr: '12:15',
      asr: '15:30',
      maghrib: '18:20',
      isha: '19:32'
    },
    alert: null
  },
  {
    regionId: 'kota-bukittinggi',
    region: 'Kota Bukittinggi',
    temperature: 22,
    feelsLike: 20,
    condition: 'rainy',
    conditionLabel: { id: 'Hujan', en: 'Rainy' },
    humidity: 85,
    windSpeed: 15,
    windDirection: 'W',
    rainProbability: 85,
    visibility: 5,
    uvIndex: 2,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'rainy', high: 23, low: 17, rainProbability: 85 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'rainy', high: 22, low: 16, rainProbability: 80 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'partly-cloudy', high: 25, low: 18, rainProbability: 40 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'sunny', high: 26, low: 18, rainProbability: 20 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'sunny', high: 27, low: 19, rainProbability: 15 }
    ],
    prayerTimes: {
      fajr: '04:55',
      sunrise: '06:08',
      dhuhr: '12:10',
      asr: '15:25',
      maghrib: '18:14',
      isha: '19:26'
    },
    alert: {
      level: 'warning',
      title: { id: 'Peringatan Cuaca', en: 'Weather Alert' },
      message: {
        id: 'Kemungkinan hujan lebat di Bukittinggi. Aktivitas outdoor mungkin terdampak. Pertimbangkan alternatif wisata indoor.',
        en: 'Heavy rain likely in Bukittinggi. Outdoor activities may be affected. Consider indoor tourism alternatives.'
      },
      affectedActivities: ['Trekking Ngarai Sianok', 'Off-road', 'Paralayang'],
      alternatives: [
        { type: 'destination', id: 'bukittinggi-jam-gadang', name: { id: 'Jam Gadang (Area Terlindung)', en: 'Jam Gadang (Covered Area)' } },
        { type: 'destination', id: 'bukittinggi-fort-de-kock', name: { id: 'Museum Fort de Kock', en: 'Fort de Kock Museum' } },
        { type: 'destination', id: 'sawahlunto-museum-kereta-api', name: { id: 'Museum Kereta Api Sawahlunto', en: 'Sawahlunto Railway Museum' } },
        { type: 'destination', id: 'padpanjang-pdikm', name: { id: 'PDIKM Padang Panjang', en: 'PDIKM Padang Panjang' } },
        { type: 'culinary', id: 'bukittinggi-nasi-kapau', name: { id: 'Wisata Kuliner Nasi Kapau', en: 'Nasi Kapau Culinary Tour' } },
        { type: 'culinary', id: 'padpanjang-sate-mak-syukur', name: { id: 'Sate Mak Syukur', en: 'Sate Mak Syukur' } }
      ]
    }
  },
  {
    regionId: 'kota-padang-panjang',
    region: 'Kota Padang Panjang',
    temperature: 20,
    feelsLike: 18,
    condition: 'cloudy',
    conditionLabel: { id: 'Berawan', en: 'Cloudy' },
    humidity: 80,
    windSpeed: 12,
    windDirection: 'SW',
    rainProbability: 55,
    visibility: 7,
    uvIndex: 3,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'cloudy', high: 21, low: 15, rainProbability: 55 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'rainy', high: 20, low: 14, rainProbability: 70 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'partly-cloudy', high: 23, low: 16, rainProbability: 35 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'sunny', high: 24, low: 16, rainProbability: 20 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'sunny', high: 25, low: 17, rainProbability: 15 }
    ],
    prayerTimes: {
      fajr: '04:53',
      sunrise: '06:06',
      dhuhr: '12:08',
      asr: '15:22',
      maghrib: '18:12',
      isha: '19:24'
    },
    alert: null
  },
  {
    regionId: 'kota-payakumbuh',
    region: 'Kota Payakumbuh',
    temperature: 26,
    feelsLike: 27,
    condition: 'sunny',
    conditionLabel: { id: 'Cerah', en: 'Sunny' },
    humidity: 65,
    windSpeed: 10,
    windDirection: 'E',
    rainProbability: 15,
    visibility: 15,
    uvIndex: 8,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'sunny', high: 28, low: 20, rainProbability: 15 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 29, low: 21, rainProbability: 10 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'partly-cloudy', high: 27, low: 20, rainProbability: 25 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'sunny', high: 28, low: 20, rainProbability: 15 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'partly-cloudy', high: 27, low: 19, rainProbability: 30 }
    ],
    prayerTimes: {
      fajr: '04:50',
      sunrise: '06:03',
      dhuhr: '12:05',
      asr: '15:18',
      maghrib: '18:08',
      isha: '19:20'
    },
    alert: null
  },
  {
    regionId: 'kota-pariaman',
    region: 'Kota Pariaman',
    temperature: 30,
    feelsLike: 33,
    condition: 'partly-cloudy',
    conditionLabel: { id: 'Berawan Sebagian', en: 'Partly Cloudy' },
    humidity: 74,
    windSpeed: 20,
    windDirection: 'SW',
    rainProbability: 35,
    visibility: 12,
    uvIndex: 6,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'partly-cloudy', high: 31, low: 24, rainProbability: 35 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 32, low: 25, rainProbability: 20 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'sunny', high: 33, low: 25, rainProbability: 15 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'partly-cloudy', high: 31, low: 24, rainProbability: 30 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'rainy', high: 28, low: 22, rainProbability: 65 }
    ],
    prayerTimes: {
      fajr: '05:00',
      sunrise: '06:13',
      dhuhr: '12:13',
      asr: '15:28',
      maghrib: '18:18',
      isha: '19:30'
    },
    alert: null
  },
  {
    regionId: 'kabupaten-agam',
    region: 'Kabupaten Agam',
    temperature: 24,
    feelsLike: 22,
    condition: 'partly-cloudy',
    conditionLabel: { id: 'Berawan Sebagian', en: 'Partly Cloudy' },
    humidity: 76,
    windSpeed: 12,
    windDirection: 'W',
    rainProbability: 40,
    visibility: 10,
    uvIndex: 5,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'partly-cloudy', high: 25, low: 18, rainProbability: 40 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 27, low: 19, rainProbability: 20 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'sunny', high: 28, low: 20, rainProbability: 15 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'partly-cloudy', high: 26, low: 18, rainProbability: 35 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'rainy', high: 23, low: 16, rainProbability: 70 }
    ],
    prayerTimes: {
      fajr: '04:58',
      sunrise: '06:11',
      dhuhr: '12:11',
      asr: '15:26',
      maghrib: '18:16',
      isha: '19:28'
    },
    alert: null
  },
  {
    regionId: 'kabupaten-lima-puluh-kota',
    region: 'Kabupaten Lima Puluh Kota',
    temperature: 27,
    feelsLike: 28,
    condition: 'sunny',
    conditionLabel: { id: 'Cerah', en: 'Sunny' },
    humidity: 67,
    windSpeed: 8,
    windDirection: 'E',
    rainProbability: 20,
    visibility: 15,
    uvIndex: 7,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'sunny', high: 29, low: 21, rainProbability: 20 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 30, low: 22, rainProbability: 15 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'partly-cloudy', high: 28, low: 21, rainProbability: 30 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'sunny', high: 29, low: 21, rainProbability: 20 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'partly-cloudy', high: 27, low: 20, rainProbability: 35 }
    ],
    prayerTimes: {
      fajr: '04:48',
      sunrise: '06:01',
      dhuhr: '12:03',
      asr: '15:16',
      maghrib: '18:06',
      isha: '19:18'
    },
    alert: null
  },
  {
    regionId: 'kabupaten-tanah-datar',
    region: 'Kabupaten Tanah Datar',
    temperature: 23,
    feelsLike: 21,
    condition: 'partly-cloudy',
    conditionLabel: { id: 'Berawan Sebagian', en: 'Partly Cloudy' },
    humidity: 73,
    windSpeed: 10,
    windDirection: 'SW',
    rainProbability: 35,
    visibility: 12,
    uvIndex: 5,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'partly-cloudy', high: 25, low: 17, rainProbability: 35 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 26, low: 18, rainProbability: 20 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'sunny', high: 27, low: 19, rainProbability: 15 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'cloudy', high: 24, low: 16, rainProbability: 45 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'rainy', high: 22, low: 15, rainProbability: 70 }
    ],
    prayerTimes: {
      fajr: '04:56',
      sunrise: '06:09',
      dhuhr: '12:09',
      asr: '15:24',
      maghrib: '18:14',
      isha: '19:26'
    },
    alert: null
  },
  {
    regionId: 'kabupaten-pesisir-selatan',
    region: 'Kabupaten Pesisir Selatan',
    temperature: 29,
    feelsLike: 32,
    condition: 'sunny',
    conditionLabel: { id: 'Cerah', en: 'Sunny' },
    humidity: 70,
    windSpeed: 22,
    windDirection: 'S',
    rainProbability: 20,
    visibility: 15,
    uvIndex: 8,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'sunny', high: 30, low: 23, rainProbability: 20 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 31, low: 24, rainProbability: 15 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'partly-cloudy', high: 29, low: 22, rainProbability: 30 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'sunny', high: 30, low: 23, rainProbability: 20 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'partly-cloudy', high: 28, low: 22, rainProbability: 35 }
    ],
    prayerTimes: {
      fajr: '05:04',
      sunrise: '06:17',
      dhuhr: '12:17',
      asr: '15:32',
      maghrib: '18:22',
      isha: '19:34'
    },
    alert: null
  },
  {
    regionId: 'kabupaten-kepulauan-mentawai',
    region: 'Kepulauan Mentawai',
    temperature: 28,
    feelsLike: 30,
    condition: 'sunny',
    conditionLabel: { id: 'Cerah', en: 'Sunny' },
    humidity: 75,
    windSpeed: 25,
    windDirection: 'SW',
    rainProbability: 25,
    visibility: 20,
    uvIndex: 9,
    forecast: [
      { day: { id: 'Hari Ini', en: 'Today' }, condition: 'sunny', high: 29, low: 23, rainProbability: 25 },
      { day: { id: 'Besok', en: 'Tomorrow' }, condition: 'sunny', high: 30, low: 24, rainProbability: 20 },
      { day: { id: 'Lusa', en: 'Day After' }, condition: 'sunny', high: 30, low: 24, rainProbability: 15 },
      { day: { id: 'Kamis', en: 'Thursday' }, condition: 'partly-cloudy', high: 28, low: 23, rainProbability: 30 },
      { day: { id: 'Jumat', en: 'Friday' }, condition: 'partly-cloudy', high: 27, low: 22, rainProbability: 40 }
    ],
    prayerTimes: {
      fajr: '05:08',
      sunrise: '06:21',
      dhuhr: '12:20',
      asr: '15:35',
      maghrib: '18:26',
      isha: '19:38'
    },
    alert: null
  }
];

export const getWeatherByRegion = (regionId) => {
  const found = weatherData.find(w => w.regionId === regionId);
  return found || weatherData[0];
};

export const getWeatherAlert = (regionId) => {
  const weather = getWeatherByRegion(regionId);
  return weather?.alert || null;
};

export const getWeatherConditionIcon = (condition) => {
  const icons = {
    'sunny': '☀️',
    'partly-cloudy': '⛅',
    'cloudy': '☁️',
    'rainy': '🌧️',
    'stormy': '⛈️',
    'foggy': '🌫️',
    'windy': '💨',
    'snowy': '❄️'
  };
  return icons[condition] || '🌤️';
};

export const getWeatherConditionColor = (condition) => {
  const colors = {
    'sunny': 'text-yellow-500',
    'partly-cloudy': 'text-blue-400',
    'cloudy': 'text-gray-400',
    'rainy': 'text-blue-600',
    'stormy': 'text-purple-600',
    'foggy': 'text-gray-500',
    'windy': 'text-teal-400',
    'snowy': 'text-blue-200'
  };
  return colors[condition] || 'text-gray-400';
};
