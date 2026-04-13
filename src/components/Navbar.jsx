import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Globe, Users, ArrowRight } from 'lucide-react';
import { mockData } from '../data/mockData';

const Navbar = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = mockData.translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'kn' : 'en');
  };

  const navLinks = [
    { name: t.planVisit, href: '#info' },
    { name: t.explore, href: '#explore' },
    { name: t.map, href: '#map' },
    { name: t.nearby, href: '#nearby' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <MapPin className={`h-8 w-8 ${scrolled ? 'text-primary-600' : 'text-primary-100'}`} />
            <span className={`font-display font-bold text-xl md:text-2xl ${scrolled ? 'text-gray-900' : 'text-white drop-shadow-md'}`}>
               Mysore Palace
             </span>
           </div>

           {/* Live Crowd Status - Desktop */}
           <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
             <div className="relative">
               <div className={`w-2 h-2 rounded-full ${mockData.liveStatus[lang].color === 'text-green-500' ? 'bg-green-500' : 'bg-yellow-500'} animate-pulse`}></div>
               <div className={`absolute inset-0 w-2 h-2 rounded-full ${mockData.liveStatus[lang].color === 'text-green-500' ? 'bg-green-500/50' : 'bg-yellow-500/50'} animate-ping`}></div>
             </div>
             <span className={`text-[10px] font-bold uppercase tracking-widest ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
               {mockData.liveStatus[lang].label}: <span className={scrolled ? 'text-primary-600' : 'text-primary-300'}>{mockData.liveStatus[lang].status}</span>
             </span>
           </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary-500 ${scrolled ? 'text-gray-600' : 'text-white/90 hover:text-white drop-shadow-sm'}`}
              >
                {link.name}
              </a>
            ))}
            <div className={`flex items-center gap-1 p-1 rounded-full transition-all ${
              scrolled 
                ? 'bg-primary-50 border border-primary-100' 
                : 'bg-white/10 border border-white/20 backdrop-blur-sm'
            }`}>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
                  lang === 'en' 
                    ? 'bg-primary-600 text-white shadow-sm' 
                    : scrolled ? 'text-primary-700 hover:text-primary-800' : 'text-white/70 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('kn')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
                  lang === 'kn' 
                    ? 'bg-primary-600 text-white shadow-sm' 
                    : scrolled ? 'text-primary-700 hover:text-primary-800' : 'text-white/70 hover:text-white'
                }`}
              >
                KN
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <div className={`flex items-center gap-1 p-1 rounded-full ${scrolled ? 'bg-primary-50' : 'bg-white/20'}`}>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
                  lang === 'en' 
                    ? 'bg-primary-600 text-white shadow-sm' 
                    : scrolled ? 'text-primary-700' : 'text-white/70'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('kn')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
                  lang === 'kn' 
                    ? 'bg-primary-600 text-white shadow-sm' 
                    : scrolled ? 'text-primary-700' : 'text-white/70'
                }`}
              >
                KN
              </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={scrolled ? 'text-gray-600' : 'text-white'}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100">
          <div className="px-4 py-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:text-primary-600 font-medium text-lg py-2 border-b border-gray-50 last:border-0 flex items-center justify-between"
              >
                {link.name}
                <ArrowRight className="h-4 w-4 text-gray-300" />
              </a>
            ))}
            
            {/* Live Status - Mobile */}
            <div className="mt-4 p-4 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Users className="h-4 w-4 text-primary-600" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{mockData.liveStatus[lang].label}</p>
                  <p className="text-sm font-bold text-gray-900">{mockData.liveStatus[lang].status}</p>
                </div>
              </div>
              <span className="text-xs font-medium text-primary-600 bg-white px-2 py-1 rounded-md shadow-sm border border-black/5">
                {mockData.liveStatus[lang].wait}
              </span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
