import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { mockData } from '../data/mockData';
import DetailModal from './DetailModal';

const ExploreSection = ({ lang }) => {
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const translations = mockData.translations[lang];
  
  const filteredSpots = mockData.exploreSpots.filter(spot => {
    const title = spot.title[lang].toLowerCase();
    const desc = spot.description[lang].toLowerCase();
    const query = searchQuery.toLowerCase();
    return title.includes(query) || desc.includes(query);
  });

  const handleReadMore = (spot) => {
    setSelectedSpot(spot);
    setIsModalOpen(true);
  };

  return (
    <section id="explore" className="section-container bg-orange-50/20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{translations.explore}</h2>
        <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full"></div>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Discover the magnificent architecture and historically significant spots inside the Mysore Palace.</p>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-12 relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
        </div>
        <input
          type="text"
          placeholder={translations.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none text-gray-900 placeholder-gray-400"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <span className="text-xl">×</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredSpots.length > 0 ? (
            filteredSpots.map((spot, idx) => (
              <motion.div 
                key={spot.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10 }}
                className="group card overflow-hidden flex flex-col"
              >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={spot.imageUrl} 
                alt={spot.title[lang]} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
              <div className="absolute bottom-4 left-6">
                <div className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-1">{translations.floor} {spot.floor}</div>
                <h3 className="text-2xl font-bold text-white drop-shadow-md">
                  {spot.title[lang]}
                </h3>
              </div>
            </div>
            <div className="p-6 flex-grow bg-white">
              <p className="text-gray-600 leading-relaxed line-clamp-3">
                {spot.description[lang]}
              </p>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button 
                onClick={() => handleReadMore(spot)}
                className="text-sm font-semibold text-primary-600 hover:text-primary-700 uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                {translations.readMore} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="col-span-full py-24 text-center"
        >
          <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-gray-500 text-lg">{translations.noResults}</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="mt-4 text-primary-600 font-bold hover:underline"
          >
            Clear search
          </button>
        </motion.div>
      )}
      </AnimatePresence>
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

export default ExploreSection;
