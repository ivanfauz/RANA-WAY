import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { BookingProvider } from './context/BookingContext';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingChatBot from './components/ai/FloatingChatBot';

// Pages
import Home from './pages/Home';
import Explore from './pages/Explore';
import RanaWays from './pages/RanaWays';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Culinary from './pages/Culinary';
import Hotels from './pages/Hotels';
import HotelDetail from './pages/HotelDetail';
import Trips from './pages/Trips';
import TripDetail from './pages/TripDetail';
import Events from './pages/Events';
import TripPlanner from './pages/TripPlanner';
import AITravelAssistant from './pages/AITravelAssistant';
import Weather from './pages/Weather';
import Mosques from './pages/Mosques';
import Qibla from './pages/Qibla';
import PrayerTimes from './pages/PrayerTimes';
import Booking from './pages/Booking';
import Reviews from './pages/Reviews';

import './index.css';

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
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/rana-ways" element={<RanaWays />} />
                  <Route path="/destinations" element={<Destinations />} />
                  <Route path="/destinations/:id" element={<DestinationDetail />} />
                  <Route path="/culinary" element={<Culinary />} />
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
                </Routes>
              </main>
              <Footer />
              {/* Floating AI Chatbot - visible on all pages */}
              <FloatingChatBot />
            </div>
          </Router>
        </BookingProvider>
      </AppProvider>
    </LanguageProvider>
  );
}

export default App;
