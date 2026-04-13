import React from 'react';
import { PhoneCall, ShieldAlert, HeartPulse, Info } from 'lucide-react';
import { mockData } from '../data/mockData';

const getIcon = (type) => {
  switch (type) {
    case 'Police': return <ShieldAlert className="w-6 h-6 text-blue-600" />;
    case 'Medical': return <HeartPulse className="w-6 h-6 text-red-600" />;
    case 'Tourist Helpline': return <Info className="w-6 h-6 text-primary-600" />;
    default: return <PhoneCall className="w-6 h-6 text-gray-600" />;
  }
};

const EmergencySection = ({ lang }) => {
  const contacts = mockData.emergencyContacts;
  const t = mockData.translations[lang];

  return (
    <section className="section-container bg-white">
      <div className="max-w-4xl mx-auto glass-card border-red-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10"></div>
        
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center animate-pulse">
              <PhoneCall className="w-7 h-7 text-red-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{t.emergency}</h2>
              <p className="text-gray-500 mt-1">Quick contacts for any assistance required</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contacts.map((contact, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <div className="mb-4 bg-white p-3 rounded-full shadow-sm">
                  {getIcon(contact.type)}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{contact.type}</h3>
                <p className="text-sm text-gray-500 mb-2">{contact.label}</p>
                <a href={`tel:${contact.number}`} className="text-xl font-bold text-primary-600 hover:text-primary-800 transition-colors">
                  {contact.number}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;
