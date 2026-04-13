import React from 'react';
import { motion } from 'framer-motion';
import { Clock, IndianRupee, AlertCircle, Sunrise } from 'lucide-react';
import { mockData } from '../data/mockData';

const InfoSection = ({ lang }) => {
  const info = mockData.palaceInfo[lang];
  const t = mockData.translations[lang];

  return (
    <section id="info" className="section-container bg-white relative z-20 -mt-6 rounded-t-3xl shadow-[0_-10px_40px_rgb(0,0,0,0.1)]">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{t.essentialInfo}</h2>
        <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Timings */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -5 }}
          className="card p-6 bg-white border border-gray-100 shadow-sm"
        >
          <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mb-5 text-primary-600">
            <Clock className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">{t.timings}</h3>
          <p className="text-gray-700 font-medium">{info.timings}</p>
          <div className="mt-4 pt-4 border-t border-orange-100">
            <p className="text-sm font-semibold text-primary-700 mb-1">{t.illumination}:</p>
            <p className="text-sm text-gray-600">{info.illumination}</p>
          </div>
        </motion.div>

        {/* Pricing */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -5 }}
          className="card p-6 bg-white border border-gray-100 shadow-sm"
        >
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-5 text-green-600">
            <IndianRupee className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">{t.ticketPricing}</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="flex justify-between border-b border-orange-100 pb-1"><span>Indian Adult:</span> <span className="font-semibold">{info.pricing.indianAdult}</span></li>
            <li className="flex justify-between border-b border-orange-100 pb-1"><span>Indian Child:</span> <span className="font-semibold">{info.pricing.indianChild}</span></li>
            <li className="flex justify-between border-b border-orange-100 pb-1"><span>Foreign Adult:</span> <span className="font-semibold">{info.pricing.foreignAdult}</span></li>
            <li className="flex justify-between"><span>Students:</span> <span className="font-semibold">{info.pricing.student}</span></li>
          </ul>
        </motion.div>

        {/* Rules */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -5 }}
          className="card p-6 bg-white border border-gray-100 shadow-sm lg:col-span-1"
        >
          <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center mb-5 text-red-600">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">{t.entryRules}</h3>
          <ul className="space-y-2 text-sm text-gray-700 list-disc pl-4">
            {info.rules.map((rule, idx) => (
              <li key={idx} className="leading-snug">{rule}</li>
            ))}
          </ul>
        </motion.div>

        {/* Best Time */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -5 }}
          className="card p-6 bg-white border border-gray-100 shadow-sm lg:col-span-1"
        >
          <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center mb-5 text-yellow-600">
            <Sunrise className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">{t.bestVisitTime}</h3>
          <p className="text-gray-700 leading-relaxed">
            {info.bestTime}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default InfoSection;
