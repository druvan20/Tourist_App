import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { mockData } from '../data/mockData';

const MapSection = ({ lang }) => {
  const t = mockData.translations[lang];

  return (
    <section id="map" className="section-container bg-white">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:w-1/3"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{t.locationMap}</h2>
          <div className="h-1.5 w-24 bg-primary-500 rounded-full mb-6"></div>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Mysore Palace is located in the heart of Mysore city. It is easily accessible from the railway station and bus stand, with ample parking available at the South and Town Hall gates.
          </p>
          
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-start gap-4 p-4 bg-orange-50/50 rounded-xl border border-orange-100">
              <MapPin className="text-primary-600 w-6 h-6 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900">{t.address}</h4>
                <p className="text-sm text-gray-600">Sayyaji Rao Rd, Agrahara, Chamrajpura, Mysuru, Karnataka 570001</p>
              </div>
            </div>
          </div>

          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=12.3051352,76.6551487" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-primary w-full shadow-lg group"
          >
            <Navigation className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
            {t.getDirections}
          </a>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:w-2/3 w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-xl border-4 border-white"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15592.518880620138!2d76.64966555132644!3d12.30513511195325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf7011d8c11571%3A0xe5a3eb17b1580970!2sMysore%20Palace!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location of Mysore Palace"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default MapSection;
