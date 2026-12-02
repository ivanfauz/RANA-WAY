import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { BookingProvider } from './context/BookingContext';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BottomNav from './components/layout/BottomNav';
import FloatingChatBot from './components/ai/FloatingChatBot';
import ErrorBoundary from './components/ErrorBoundary';

// Route-level code splitting — each page loads on demand
const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const RanaWays = lazy(() => import('./pages/RanaWays'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetail = lazy(() => import('./pages/DestinationDetail'));
const Culinary = lazy(() => import('./pages/Culinary'));
const Hotels = lazy(() => import('./pages/Hotels'));
const HotelDetail = lazy(() => import('./pages/HotelDetail'));
const Trips = lazy(() => import('./pages/Trips'));
const TripDetail = lazy(() => import('./pages/TripDetail'));
const Events = lazy(() => import('./pages/Events'));
const TripPlanner = lazy(() => import('./pages/TripPlanner'));
const AITravelAssistant = lazy(() => import('./pages/AITravelAssistant'));
const Weather = lazy(() => import('./pages/Weather'));
const Mosques = lazy(() => import('./pages/Mosques'));
const Qibla = lazy(() => import('./pages/Qibla'));
const PrayerTimes = lazy(() => import('./pages/PrayerTimes'));
const Booking = lazy(() => import('./pages/Booking'));
const Reviews = lazy(() => import('./pages/Reviews'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="pt-16 min-h-[60vh] flex items-center justify-center" role="status" aria-live="polite">
    <div className="w-10 h-10 border-4 border-maroon border-t-transparent rounded-full animate-spin" aria-hidden="true" />
    <span className="sr-only">Loading…</span>
  </div>
);

// Scroll to top on every route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <BookingProvider>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-cream-50">
              <Navbar />
              <main id="main-content" className="flex-1">
                <ErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/explore" element={<Explore />} />
                    <Route path="/rana-ways" element={<RanaWays />} />
                    <Route path="/destinations" element={<Destinations />} />
                    <Route path="/destinations/:id" element={<DestinationDetail />} />
                    <Route path="/culinary" element={<Culinary />} />
                    <Route path="/culinary/:id" element={<Culinary />} />
                    <Route path="/hotels" element={<Hotels />} />
                    <Route path="/hotels/:id" element={<HotelDetail />} />
                    <Route path="/trips" element={<Trips />} />
                    <Route path="/trips/:id" element={<TripDetail />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/planner" element={<TripPlanner />} />
                    <Route path="/ai-assistant" element={<AITravelAssistant />} />
                    <Route path="/weather" element={<Weather />} />
                    <Route path="/mosques" element={<Mosques />} />
                    <Route path="/qibla" element={<Qibla />} />
                    <Route path="/prayer-times" element={<PrayerTimes />} />
                    <Route path="/booking" element={<Booking />} />
                    <Route path="/booking/:id" element={<Booking />} />
                    <Route path="/reviews" element={<Reviews />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                  </Suspense>
                </ErrorBoundary>
              </main>
              <Footer />
              <BottomNav />
              <FloatingChatBot />
            </div>
          </Router>
        </BookingProvider>
      </AppProvider>
    </LanguageProvider>
  );
}

export default App;
