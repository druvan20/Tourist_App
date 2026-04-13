import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Info, ArrowRight, Layers } from 'lucide-react';
import { mockData } from '../data/mockData';
import DetailModal from './DetailModal';

const InteractiveMap = ({ lang }) => {
  const [activeFloor, setActiveFloor] = useState(0);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const t = mockData.translations[lang];
  const spots = mockData.exploreSpots.filter(s => s.floor === activeFloor);

  const handleSpotClick = (spot) => {
    setSelectedSpot(spot);
    setIsModalOpen(true);
  };

  const floors = [
    { level: 0, name: lang === 'en' ? 'Ground Floor' : 'ನೆಲಮಡಿ' },
    { level: 1, name: lang === 'en' ? 'First Floor' : 'ಮೊದಲ ಮಹಡಿ' }
  ];

  return (
    <section id="internal-map" className="section-container bg-white border-y border-gray-100">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left: Interactive SVG Map */}
        <div className="lg:w-1/2 w-full">
          <div className="text-left mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              {t.internalDirections}
            </h2>
            <div className="h-1.5 w-24 bg-primary-500 rounded-full mb-6"></div>
            <p className="text-gray-600">Navigate the palace interiors using our interactive floor plan.</p>
          </div>

          <div className="relative aspect-video bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden group">
            {/* SVG Floor Plan Background (Premium Schematic) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>
            
            <svg viewBox="0 0 100 60" className="w-full h-full text-primary-900/10">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Outer Walls */}
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                d="M15,10 L85,10 L85,50 L15,50 Z" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.8" 
              />
              
              {/* Complex Internal Partitions for Industry Look */}
              <path d="M35,10 V25 M35,35 V50 M65,10 V25 M65,35 V50 M15,30 H35 M65,30 H85 M35,20 H65 M35,40 H65" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 2" />
              <rect x="42" y="15" width="16" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="0.2" />
              <rect x="42" y="35" width="16" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="0.2" />
              
              {/* Central Courtyard Detail */}
              <circle cx="50" cy="30" r="8" fill="white" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="50" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 1" />
              <path d="M50,22 V38 M42,30 H58" stroke="currentColor" strokeWidth="0.1" />
            </svg>

            {/* Markers */}
            {spots.map((spot) => (
              <motion.div
                key={spot.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute"
                style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
              >
                <div 
                  className="relative -translate-x-1/2 -translate-y-1/2 group/marker"
                  onClick={() => handleSpotClick(spot)}
                >
                  <div className="absolute inset-0 animate-ping rounded-full bg-primary-400 opacity-40"></div>
                  <div className="relative bg-primary-600 text-white p-2.5 rounded-full shadow-lg cursor-pointer hover:bg-primary-700 hover:scale-110 transition-all duration-300 ring-4 ring-white">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white p-3 rounded-xl shadow-xl opacity-0 scale-95 group-hover/marker:opacity-100 group-hover/marker:scale-100 transition-all pointer-events-none z-10 border border-gray-100">
                    <p className="font-bold text-gray-900 text-sm mb-1">{spot.title[lang]}</p>
                    <p className="text-xs text-gray-500 line-clamp-2">{spot.description[lang]}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Floating Floor Switcher */}
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/80 backdrop-blur-md p-1.5 rounded-2xl border border-gray-100 shadow-xl">
              <div className="p-2 bg-primary-50 rounded-xl">
                <Layers className="w-4 h-4 text-primary-600" />
              </div>
              <span className="text-xs font-bold text-gray-500 mr-2 uppercase tracking-widest">{t.floor}s</span>
            </div>

            <div className="absolute bottom-6 right-6 flex flex-col gap-3">
              {floors.map((f) => (
                <button
                  key={f.level}
                  onClick={() => setActiveFloor(f.level)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all shadow-md ${
                    activeFloor === f.level 
                      ? 'bg-primary-600 text-white translate-x-1 ring-4 ring-primary-100' 
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Key Point List */}
        <div className="lg:w-1/2 w-full space-y-6">
          <div className="bg-primary-50 p-8 rounded-3xl border border-primary-100">
            <div className="flex items-center gap-3 mb-6">
              <Info className="w-6 h-6 text-primary-600" />
              <h3 className="text-2xl font-bold text-gray-900">Tour Highlights on this Floor</h3>
            </div>
            
            <div className="space-y-4">
              {spots.length > 0 ? (
                spots.map((spot) => (
                  <button 
                    key={spot.id} 
                    onClick={() => handleSpotClick(spot)}
                    className="w-full text-left bg-white p-6 rounded-2xl shadow-sm border border-black/5 hover:border-primary-200 hover:shadow-md transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{spot.title[lang]}</h4>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-1">{spot.description[lang]}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-primary-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white group-hover:scale-110 transition-all">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-gray-500 italic uppercase tracking-widest text-sm text-center py-10">No key spots on this level</p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-gray-50 p-6 rounded-2xl text-sm text-gray-500">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Tip: Follow the designated yellow arrows inside the palace for the best experience.
          </div>
        </div>
      </div>

      <DetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        spot={selectedSpot} 
        lang={lang} 
      />
    </section>
  );
};

export default InteractiveMap;
