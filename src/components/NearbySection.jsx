import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, ShoppingBag, Car } from 'lucide-react';
import { mockData } from '../data/mockData';

const NearbySection = () => {
  const { restaurants, shops, parking } = mockData.nearbyPlaces;

  const categories = [
    { title: "Restaurants", icon: <Utensils className="w-5 h-5" />, data: restaurants, bgColor: "bg-blue-50", iconBg: "bg-blue-100", textColor: "text-blue-600" },
    { title: "Shopping", icon: <ShoppingBag className="w-5 h-5" />, data: shops, bgColor: "bg-purple-50", iconBg: "bg-purple-100", textColor: "text-purple-600" },
    { title: "Parking Area", icon: <Car className="w-5 h-5" />, data: parking, bgColor: "bg-green-50", iconBg: "bg-green-100", textColor: "text-green-600" }
  ];

  return (
    <section id="nearby" className="section-container bg-orange-50/30">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Nearby Facilities</h2>
        <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className={`card p-6 ${category.bgColor} border-none`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 ${category.iconBg} ${category.textColor} rounded-xl flex items-center justify-center`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-bold">{category.title}</h3>
            </div>
            
            <div className="space-y-4">
              {category.data.map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-black/5 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded-full whitespace-nowrap ml-2">
                      {item.distance}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default NearbySection;
