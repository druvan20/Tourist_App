import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, Lightbulb, Map as MapIcon, Navigation } from 'lucide-react';
import { mockData } from '../data/mockData';

const DetailModal = ({ isOpen, onClose, spot, lang }) => {
  if (!spot) return null;
  const t = mockData.translations[lang];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col md:flex-row"
          >
            {/* Close Button Mobile */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 md:hidden bg-white/20 backdrop-blur-md p-2 rounded-full text-white"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left: Image & Quick Stats */}
            <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
              <img
                src={spot.imageUrl}
                alt={spot.title[lang]}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="flex items-center gap-2 text-primary-300 text-sm font-bold uppercase tracking-wider mb-2">
                  <MapIcon className="w-4 h-4" />
                  {t.floor} {spot.floor}
                </div>
                <h3 className="text-3xl font-bold text-white leading-tight">
                  {spot.title[lang]}
                </h3>
              </div>
            </div>

            {/* Right: Detailed Content */}
            <div className="md:w-3/5 p-8 md:p-12 overflow-y-auto bg-gray-50 flex flex-col gap-8">
              {/* Close Button Desktop */}
              <button
                onClick={onClose}
                className="hidden md:block absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Historical Context */}
              <div>
                <div className="flex items-center gap-2 text-primary-600 mb-3">
                  <Info className="w-5 h-5" />
                  <h4 className="font-bold text-lg uppercase tracking-wide">{t.readMore}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {spot.detailedInfo[lang]}
                </p>
              </div>

              {/* Key Facts Grid */}
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center gap-2 text-primary-600 mb-1">
                  <Lightbulb className="w-5 h-5" />
                  <h4 className="font-bold text-lg uppercase tracking-wide">{t.keyFacts}</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {spot.facts[lang].map((fact, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0" />
                      <span className="text-gray-600 text-sm font-medium">{fact}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-4 flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex-1 py-4 text-lg">
                  Explore Virtually
                </button>
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=Mysore+Palace+${encodeURIComponent(spot.title.en)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 py-4 text-lg border-2 border-primary-100 hover:border-primary-500 transition-all flex items-center justify-center gap-2"
                >
                  <Navigation className="w-5 h-5" />
                  {t.openInMaps}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DetailModal;
