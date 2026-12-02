# RANA WAY

Muslim-friendly travel platform for exploring West Sumatra (Ranah Minang) — destinations, hotels, halal culinary, mosques, prayer times, Qibla direction, trip planning, and an AI travel assistant.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS (custom maroon/gold/cream palette)
- React Router
- Lucide Icons

## Features

- **Destinations & Hotels** — browse, filter by category and region
- **Trips & Events** — curated trip packages with booking flow
- **Trip Planner** — build day-by-day itineraries
- **AI Assistant** — rule-based travel assistant (Groq-powered, see `.env.example`)
- **Muslim Friendly** — prayer times, Qibla direction, nearby mosques, halal food guide
- **Weather Alerts** — smart suggestions for alternative destinations/activities
- **Reviews** — rate and review destinations, hotels, and trips
- **Bilingual** — full Indonesian / English UI

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  components/   # UI components by feature
  context/      # Language, Booking, App contexts
  data/         # Destinations, hotels, trips, culinary, weather data
  pages/        # Route pages
  utils/        # Helpers & AI engine
```
