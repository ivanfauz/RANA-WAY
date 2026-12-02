# RANA WAY

**Your Way to Explore West Sumatra** — portal pariwisata Sumatera Barat yang ramah Muslim.

RANA WAY membantu wisatawan menjelajahi Ranah Minang: destinasi alam dan budaya, kuliner halal, hotel dan paket trip, hingga layanan Muslim-friendly seperti masjid, arah kiblat, dan jadwal salat. Tersedia AI travel assistant, trip planner otomatis, info cuaca dengan rekomendasi alternatif, ulasan wisatawan, dan antarmuka dwibahasa (Indonesia / English).

🔗 **Live demo:** [https://rana-way.vercel.app](https://rana-way.vercel.app)

## Fitur

- **Destinasi & Hotel** — pencarian, filter wilayah/kategori, urutkan rating/harga; state filter tersimpan di URL sehingga tautan bisa dibagikan
- **Kuliner Halal** — koleksi masakan khas Minang dengan filter halal
- **Paket Trip & Event** — detail itinerary, booking flow lengkap dengan ringkasan & riwayat pemesanan
- **Trip Planner** — alur 3 langkah (Tujuan → Budget → Minat) yang menghasilkan itinerary per hari
- **AI Travel Assistant** — asisten perjalanan berbasis rule engine lokal (tanpa API eksternal)
- **Muslim Friendly** — masjid, kompas kiblat dengan sensor perangkat (DeviceOrientation), jadwal salat astronomis per wilayah dengan hitung mundur
- **Info Cuaca** — prakiraan per wilayah + saran destinasi/aktivitas alternatif saat hujan
- **Ulasan** — rating & review per destinasi/hotel/trip
- **Dwibahasa** — pilihan bahasa tersimpan (localStorage) dan bisa dibagikan lewat `?lang=en`
- **Aksesibilitas** — WCAG 2.2 AA: skip link, label formulir, target sentuh 44px, kontras lolos AA, fokus keyboard yang jelas, halaman 404 dengan noindex

## Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (palet kustom maroon/gold/cream) |
| Routing | React Router 6 (SPA, code splitting per rute) |
| Ikon | Lucide React |
| Deployment | Vercel |

## Menjalankan Proyek Secara Lokal

**Prasyarat:** Node.js ≥ 18 dan npm.

```bash
# 1. Clone repositori
git clone https://github.com/ivanfauz/RANA-WAY.git
cd RANA-WAY

# 2. Instal dependensi
npm install

# 3. Jalankan dev server
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di peramban.

### Skrip yang tersedia

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Dev server dengan hot reload |
| `npm run build` | Build produksi ke folder `dist/` |
| `npm run preview` | Preview hasil build produksi secara lokal |
| `npm run lint` | Jalankan ESLint |
| `node scripts/smoke-test.mjs` | Uji smoke 17 rute dengan headless Chromium |
| `node scripts/optimize-images.mjs` | Generate varian WebP + og-image dari aset foto |

## Struktur Proyek

```
src/
├── components/        # Komponen UI per fitur
│   ├── layout/        # Navbar, Footer, BottomNav
│   ├── ui/            # SmartImage, Pagination, ErrorBoundary
│   ├── ai/            # FloatingChatBot, ItineraryDisplay
│   └── map/           # SmartMap
├── context/           # Language, App, Booking contexts
├── data/              # Data destinasi, hotel, kuliner, trip, wilayah
├── hooks/             # useSEO (title/meta/OG per rute)
├── pages/             # 19 halaman + 404
└── utils/             # helpers, aiEngine, prayerTimes, dll.
```

## Deployment

Proyek dideploy ke [Vercel](https://vercel.com) dan otomatis ter-deploy setiap push ke branch `main`. Konfigurasi rewrite SPA dan header ada di `vercel.json`.

## Lisensi

Dibuat untuk keperluan demonstrasi. Data destinasi bersifat contoh; jadwal salat dihitung astronomis (±1–2 menit dari jadwal resmi Kemenag) dan sebaiknya diverifikasi untuk ibadah.
