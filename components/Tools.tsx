import React from 'react';
import { TOOLS } from '../constants';

const Tools: React.FC = () => {
  return (
    <section id="tools" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-20">
          <div className="max-w-xl text-center lg:text-left space-y-6">
            <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs">The Tech Stack</h2>
            <h3 className="text-4xl lg:text-5xl font-display font-bold text-white leading-tight">Mastering <span className="text-blue-500">GTM</span> & Performance Systems</h3>
            <p className="text-slate-400 font-light text-lg leading-relaxed">
              I utilize enterprise-grade tracking platforms to audit and scale marketing efforts. My GTM setups ensure <span className="text-white font-medium">absolute data accuracy</span> for global scale.
            </p>
            
            <div className="hidden lg:block pt-8">
               <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                 <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-500">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Google_Tag_Manager_icon.svg/1024px-Google_Tag_Manager_icon.svg.png" className="w-8 h-8 object-contain" alt="GTM Focus" />
                 </div>
                 <div className="text-left">
                    <div className="text-white font-bold text-sm">GTM Specialist Certification</div>
                    <div className="text-slate-500 text-[10px] uppercase tracking-widest">Advanced Event Tracking & Attribution</div>
                 </div>
               </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 w-full lg:w-2/3">
            {TOOLS.map((tool, i) => (
              <div 
                key={i} 
                className="flex flex-col items-center justify-center p-0 bg-slate-900 border border-slate-800 rounded-[35px] transition-all duration-700 hover:border-blue-500/40 group relative overflow-hidden shadow-2xl h-64 sm:h-72"
              >
                {/* Background Digital Marketing Image */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={tool.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600'} 
                    alt="Digital Marketing Dashboard" 
                    className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-[2000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center px-6 text-center">
                  <div className="w-20 h-20 mb-6 flex items-center justify-center relative p-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group-hover:bg-blue-600 transition-all duration-500">
                    <img 
                      src={tool.logo} 
                      alt={tool.name} 
                      className="w-full h-full object-contain brightness-100 group-hover:brightness-0 group-hover:invert transition-all duration-500"
                    />
                  </div>
                  <span className="text-white text-lg font-bold tracking-tight mb-2 group-hover:text-blue-400 transition-colors">{tool.name}</span>
                  <div className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
                    <span className="text-blue-500 text-[10px] uppercase font-bold tracking-[0.2em]">{tool.category}</span>
                  </div>
                </div>
                
                {/* Hover Glow Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;