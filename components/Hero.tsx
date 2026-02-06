import React from 'react';
import { ArrowRight, BarChart3, Globe, ShieldCheck, Zap, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Premium background effects */}
      <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-blue-600/10 via-indigo-500/5 to-transparent blur-[120px] -z-10"></div>
      <div className="absolute -bottom-20 -left-20 w-[40%] h-[60%] bg-gradient-to-tr from-blue-900/20 via-blue-500/5 to-transparent blur-[100px] -z-10"></div>
      
      {/* Animated background particles */}
      <div className="absolute top-1/4 left-1/2 w-2 h-2 bg-blue-500 rounded-full blur-sm animate-pulse"></div>
      <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-indigo-500 rounded-full blur-sm animate-pulse delay-700"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7 space-y-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={14} /> Certified Performance Specialist
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-display font-extrabold leading-[1.1] text-white tracking-tight">
            Scale Your Brand <br/> 
            <span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">With Precision.</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            I transform ad spend into measurable revenue. Leveraging data science and high-conversion creative strategy to deliver <span className="text-white font-bold">consistent ROI</span> for 25+ global brands.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="premium-gradient text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 premium-button-shadow"
            >
              Explore Results <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/30 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all backdrop-blur-sm"
            >
              Get My Strategy Call
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-12 pt-10 border-t border-white/5">
            <div className="group cursor-default">
              <div className="text-4xl font-extrabold text-white group-hover:text-blue-400 transition-colors">$500k+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Managed Spend</div>
            </div>
            <div className="group cursor-default">
              <div className="text-4xl font-extrabold text-white group-hover:text-blue-400 transition-colors">4.2x</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Avg. ROAS</div>
            </div>
            <div className="group cursor-default">
              <div className="text-4xl font-extrabold text-white group-hover:text-blue-400 transition-colors">25+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Brands Scaled</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 hidden lg:block relative animate-slide-up">
           <div className="relative z-10 group">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[50px] blur-3xl opacity-50 group-hover:opacity-80 transition duration-1000"></div>
              
              {/* Main Digital Marketing Visual Frame */}
              <div className="relative bg-slate-900/90 rounded-[45px] p-2.5 border border-blue-500/20 shadow-2xl backdrop-blur-2xl overflow-hidden">
                <div className="absolute top-6 left-10 flex gap-2.5 z-20">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/60 shadow-[0_0_10px_rgba(239,68,68,0.4)]"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/60 shadow-[0_0_10px_rgba(234,179,8,0.4)]"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/60 shadow-[0_0_10px_rgba(34,197,94,0.4)]"></div>
                </div>
                
                {/* Marketing Growth Image */}
                <div className="relative rounded-[36px] overflow-hidden aspect-[4/5] lg:aspect-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=90&w=1400" 
                    alt="Digital Marketing Strategy & Growth" 
                    className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-[2500ms] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                  
                  {/* Overlay grid texture */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px]"></div>
                </div>

                {/* Floating Metric: Conversion Rate */}
                <div className="absolute top-1/2 -left-8 -translate-y-1/2 bg-slate-900/95 border border-blue-500/40 p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-3xl transform -rotate-2 hover:rotate-0 transition-all duration-500 group-hover:-translate-x-2">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em] mb-0.5">Scale Vector</div>
                      <div className="text-white font-bold text-2xl tracking-tight">+14.2%</div>
                    </div>
                  </div>
                </div>

                {/* Floating Tag: Real-time Attribution */}
                <div className="absolute top-12 right-10 bg-indigo-600/90 border border-indigo-400/30 px-5 py-2.5 rounded-full shadow-2xl backdrop-blur-md flex items-center gap-2.5 transform hover:scale-105 transition-transform">
                   <Zap size={16} className="text-white animate-pulse" />
                   <span className="text-white text-xs font-bold uppercase tracking-widest">Live Attribution</span>
                </div>
              </div>

              {/* Bottom Success Banner */}
              <div className="absolute -bottom-12 -right-6 lg:-right-12 bg-slate-900 border border-blue-500/30 p-7 rounded-[35px] shadow-[0_30px_60px_rgba(0,0,0,0.6)] backdrop-blur-3xl animate-bounce-slow z-30 group-hover:border-blue-500/60 transition-colors">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shadow-inner">
                    <BarChart3 className="text-blue-400" size={32} />
                  </div>
                  <div>
                    <div className="text-white font-bold text-2xl leading-none mb-2 tracking-tight">System ROI</div>
                    <div className="flex items-center gap-3">
                      <span className="text-blue-400 text-sm font-black tracking-[0.2em] uppercase">314.8% GROWTH</span>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Globe Element */}
              <div className="absolute -bottom-6 -left-12 bg-slate-900/90 border border-indigo-500/30 px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-2xl z-20 group-hover:translate-x-4 transition-transform duration-1000">
                 <div className="flex items-center gap-4">
                   <div className="p-2.5 bg-indigo-500/20 rounded-xl border border-indigo-500/20">
                     <Globe className="text-indigo-400" size={22} />
                   </div>
                   <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Global Market Reach</span>
                 </div>
              </div>
           </div>
           
           {/* Decorative Background Orbs */}
           <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
           <div className="absolute bottom-0 -left-16 w-48 h-48 bg-indigo-600/10 blur-[100px] rounded-full -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;