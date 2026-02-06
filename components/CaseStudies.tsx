import React from 'react';
import { CASE_STUDIES } from '../constants';
import { TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';

const CaseStudies: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-2xl">
            <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs mb-4">Case Library</h2>
            <h3 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">Battle-Tested <br/><span className="text-blue-500">Results</span></h3>
            <p className="text-slate-400 text-xl font-light leading-relaxed">Evidence of scale. Every campaign is a case study in data-driven decision making.</p>
          </div>
          <button className="premium-gradient text-white px-10 py-5 rounded-2xl font-bold transition-all transform hover:scale-105 premium-button-shadow whitespace-nowrap">
            View All Performance Data
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {CASE_STUDIES.map((study) => (
            <div key={study.id} className="group cursor-pointer">
              <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden mb-10 border border-slate-800 shadow-2xl">
                <img 
                  src={study.image} 
                  alt={study.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-brand-navy/80 backdrop-blur-xl px-5 py-2 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 border border-blue-500/20">
                    {study.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
                
                {/* Floating View Button */}
                <div className="absolute bottom-8 right-8 w-16 h-16 premium-gradient rounded-full flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                  <ArrowUpRight size={32} />
                </div>
              </div>

              <div className="space-y-6 px-4">
                <h4 className="text-4xl font-display font-bold text-white group-hover:text-blue-500 transition-colors">
                  {study.title}
                </h4>
                <p className="text-slate-400 text-lg font-light leading-relaxed">{study.description}</p>
                
                <div className="grid grid-cols-3 gap-6 pt-6">
                  {study.metrics.map((metric, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group-hover:border-blue-500/20 transition-all">
                      <div className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-2">{metric.label}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-extrabold text-white">{metric.value}</span>
                        {metric.trend === 'up' ? (
                          <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                             <TrendingUp size={16} />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                             <TrendingDown size={16} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-32 p-16 bg-gradient-to-br from-blue-700 via-indigo-700 to-indigo-900 rounded-[50px] relative overflow-hidden group shadow-[0_30px_100px_rgba(37,99,235,0.2)]">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-white">
            <div className="max-w-2xl text-center lg:text-left space-y-6">
              <h4 className="text-5xl font-display font-bold leading-tight">Ready to build your next <br/><span className="text-blue-200 underline decoration-blue-200/30 underline-offset-8">success story?</span></h4>
              <p className="text-blue-100/70 text-xl font-light leading-relaxed">Join 25+ brands who scaled their business with data-driven performance systems.</p>
            </div>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-900 px-12 py-6 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-2xl hover:shadow-white/20 active:scale-95"
            >
              Start Your Audit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;