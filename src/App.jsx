import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InfoSection from './components/InfoSection';
import ExploreSection from './components/ExploreSection';
import InteractiveMap from './components/InteractiveMap';
import MapSection from './components/MapSection';
import NearbySection from './components/NearbySection';
import EmergencySection from './components/EmergencySection';
import FeedbackForm from './components/FeedbackForm';
import Footer from './components/Footer';

function App() {
  const [lang, setLang] = useState('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for premium feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-primary-900 flex items-center justify-center z-[100]">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin mb-4"></div>
          <p className="text-primary-100 font-display font-medium tracking-widest uppercase animate-pulse">
            Loading Heritage...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-grow">
        <HeroSection lang={lang} />
        <InfoSection lang={lang} />
        <ExploreSection lang={lang} />
        <InteractiveMap lang={lang} />
        <MapSection lang={lang} />
        <NearbySection lang={lang} />
        <EmergencySection lang={lang} />
        <FeedbackForm lang={lang} />
      </main>
      <Footer lang={lang} setLang={setLang} />
    </div>
  );
}

export default App;
