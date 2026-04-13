import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { mockData } from '../data/mockData';

const FeedbackForm = ({ lang }) => {
  const [formData, setFormData] = useState({ name: '', feedback: '' });
  const [submitted, setSubmitted] = useState(false);
  const t = mockData.translations[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.feedback) {
      // In a real app, send this to backend. For now, just show success state.
      console.log('Feedback saved locally:', formData);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', feedback: '' });
      }, 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section className="section-container bg-primary-900 text-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight drop-shadow-md">{t.feedback}</h2>
          <p className="text-primary-100 text-lg">We value your visit. Please leave a review!</p>
        </div>

        {submitted ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center justify-center text-center border border-white/20 animate-fade-in shadow-xl">
            <CheckCircle2 className="w-16 h-16 text-green-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
            <p className="text-primary-100 text-lg">Your feedback helps us improve.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-semibold mb-2 text-primary-50">
                {t.namePlaceholder}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder-white/30 text-white focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="mb-8">
              <label htmlFor="feedback" className="block text-sm font-semibold mb-2 text-primary-50">
                {t.feedbackPlaceholder}
              </label>
              <textarea
                id="feedback"
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder-white/30 text-white focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all resize-none"
                placeholder="How was your visit?"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-white text-primary-900 hover:bg-gray-100 font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center group"
            >
              {t.submitFeedback}
              <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default FeedbackForm;
