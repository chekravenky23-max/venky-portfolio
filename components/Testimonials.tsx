import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-12 bg-brand-navy relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[9px] mb-1">Vouching for Growth</h2>
          <h3 className="text-3xl font-display font-bold text-white tracking-tight">Trusted Globally</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-2 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-slate-900 border border-slate-800 p-5 rounded-[20px] relative group hover:border-blue-500/20 transition-all duration-500 shadow-lg">
              <Quote className="absolute top-3 right-5 text-blue-500/5 group-hover:text-blue-500/10 transition-colors" size={32} />
              
              <div className="flex gap-1 mb-2">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={10} className="fill-blue-500 text-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,0.5)]" />
                ))}
              </div>

              <p className="text-slate-300 text-[13px] font-light italic mb-4 leading-snug tracking-tight">"{t.content}"</p>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                   <div className="absolute -inset-0.5 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-full blur-[1px] opacity-30"></div>
                   <img src={t.avatar} alt={t.name} className="relative w-8 h-8 rounded-full border border-slate-900 object-cover" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-tight leading-none">{t.name}</h4>
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-1">{t.role} @ {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/5 blur-[80px] rounded-full -z-10"></div>
    </section>
  );
};

export default Testimonials;