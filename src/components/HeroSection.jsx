import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { mockData } from '../data/mockData';
import { ArrowDown, Users, ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = ({ lang }) => {
  const t = mockData.translations[lang];
  const live = mockData.liveStatus[lang];
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900" id="home">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/images/hero.png" 
          alt="Mysore Palace at Sunset" 
          className="w-full h-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/20 to-gray-900"></div>
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.2, 0.5, 0.2], 
              scale: [1, 1.2, 1],
              x: Math.random() * 100 - 50 + "%",
              y: Math.random() * 100 - 50 + "%"
            }}
            transition={{ 
              duration: 5 + Math.random() * 5, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="absolute"
            style={{ 
              left: Math.random() * 100 + "%", 
              top: Math.random() * 100 + "%" 
            }}
          >
            <Sparkles className="text-yellow-500/20 w-8 h-8" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Live Status Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <Users className="w-4 h-4 text-white/80" />
            <span className="text-white text-xs font-bold uppercase tracking-widest">
              {live.label}: <span className={live.color}>{live.status}</span> ({live.wait})
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 drop-shadow-lg tracking-tight">
            {t.appName}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
            {t.heroSubtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#info" className="btn-primary w-full sm:w-auto text-lg px-8 py-3.5">
              {t.planVisit}
            </a>
            <a href="#internal-map" className="btn-secondary w-full sm:w-auto text-lg px-8 py-3.5 bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
              {t.internalDirections}
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        <a href="#info" className="flex flex-col items-center text-white/70 hover:text-white transition-colors">
          <span className="text-sm font-medium tracking-wide uppercase mb-2">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
