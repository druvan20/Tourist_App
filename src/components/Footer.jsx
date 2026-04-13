import React, { useState, useRef } from 'react';
import { Volume2, Pause, MapPin, Heart, Globe, ArrowRight } from 'lucide-react';
import { mockData } from '../data/mockData';

const Footer = ({ lang, setLang }) => {
  const t = mockData.translations[lang];
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.log("Audio playback not supported without interaction or file missing"));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <footer className="bg-gray-900 pt-16 pb-8 border-t border-gray-800 text-gray-300">
      {/* Hidden audio element for demo */}
      <audio ref={audioRef} src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" preload="none" loop />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
              <MapPin className="h-6 w-6 text-primary-400" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold text-white tracking-wide">Mysore Palace</h3>
              <p className="text-gray-500 text-sm">{t.appName}</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <button 
              onClick={toggleAudio}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all shadow-lg ${
                isPlaying 
                  ? 'bg-primary-600 text-white shadow-primary-600/30 ring-2 ring-primary-500 ring-offset-2 ring-offset-gray-900' 
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
              }`}
            >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                {isPlaying ? t.pauseAudio : t.playAudioGuide}
              </button>
              <p className="text-xs text-gray-500 mt-2">🎵 Immersive audio tour available</p>
            </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 pb-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 bg-white/5 p-1 rounded-full border border-white/10">
            <button 
              onClick={() => setLang('en')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              English
            </button>
            <button 
              onClick={() => setLang('kn')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${lang === 'kn' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Mysore Palace Tourism. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            Made with <Heart className="w-4 h-4 text-red-500" /> for tourists
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
