import React, { useState } from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase, Play, CheckCircle2, X, Loader2 } from 'lucide-react';

const Experience: React.FC = () => {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePlayVideo = (id: string) => {
    if (playingVideo === id) return;
    setIsLoading(true);
    setPlayingVideo(id);
  };

  const handleCloseVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPlayingVideo(null);
    setIsLoading(false);
  };

  return (
    <section id="experience" className="py-24 bg-brand-navy overflow-hidden relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs mb-4">Proof of Work</h2>
          <h3 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">Case <span className="text-blue-500">Breakdowns</span></h3>
          <p className="text-slate-400 text-lg font-light leading-relaxed">
            Real-world proof of execution. Watch my strategy deep-dives and live audits directly in the specialized frames below.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-24">
          {EXPERIENCE.map((exp, i) => (
            <div key={exp.id} className={`flex flex-col lg:flex-row gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Media Column (The Interactive Frame) */}
              <div className="w-full lg:w-1/2 relative group">
                {/* Glow Backdrop */}
                <div className={`absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[40px] blur-2xl transition-opacity duration-700 ${playingVideo === exp.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`}></div>
                
                {/* Main Dashboard Frame - Clickable Trigger */}
                <div 
                  onClick={() => handlePlayVideo(exp.id)}
                  className={`relative bg-slate-900 border border-slate-800 p-2.5 rounded-[40px] overflow-hidden shadow-2xl transition-all duration-500 
                    ${playingVideo !== exp.id ? 'cursor-pointer hover:border-blue-500/50 hover:scale-[1.01]' : 'cursor-default border-blue-500/30'}
                  `}
                >
                  {/* Browser Header Decoration */}
                  <div className="flex items-center gap-1.5 px-6 py-3 border-b border-white/5 bg-slate-950/40">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/40"></div>
                    </div>
                    <div className="ml-auto text-[9px] text-slate-600 font-bold uppercase tracking-widest truncate max-w-[150px]">
                      Session_{exp.company.replace(/\s+/g, '_')}.mp4
                    </div>
                  </div>

                  <div className="aspect-video relative rounded-b-[30px] overflow-hidden bg-black shadow-inner">
                    {playingVideo === exp.id ? (
                      <div className="w-full h-full animate-fade-in relative group/player">
                        {isLoading && (
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-950 z-10">
                            <Loader2 className="text-blue-500 animate-spin" size={40} />
                          </div>
                        )}
                        <iframe
                          src={`https://www.youtube.com/embed/${exp.videoUrl}?autoplay=1&rel=0&modestbranding=1&controls=1`}
                          title={`${exp.company} Strategy Session`}
                          onLoad={() => setIsLoading(false)}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="w-full h-full relative z-20"
                        ></iframe>
                        
                        {/* Inline Close Button - Visible on Hover over player */}
                        <button 
                          onClick={handleCloseVideo}
                          className="absolute top-4 right-4 z-30 bg-black/60 hover:bg-red-600 text-white p-2 rounded-full backdrop-blur-md border border-white/10 transition-all opacity-0 group-hover/player:opacity-100 scale-90 group-hover/player:scale-100"
                          title="Close Video"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ) : (
                      <div className="relative w-full h-full group/preview">
                        <img 
                          src={exp.image} 
                          alt={`${exp.company} Preview`} 
                          className="w-full h-full object-cover grayscale opacity-40 group-hover/preview:grayscale-0 group-hover/preview:opacity-100 group-hover/preview:scale-105 transition-all duration-[2000ms] ease-out" 
                        />
                        <div className="absolute inset-0 bg-blue-950/20 group-hover/preview:bg-transparent transition-colors duration-700 flex items-center justify-center">
                          <div className="flex flex-col items-center gap-4">
                            <div className="w-20 h-20 bg-blue-600/90 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(59,130,246,0.5)] transform scale-90 group-hover/preview:scale-100 transition-all duration-500 border border-white/20 animate-pulse group-hover/preview:animate-none">
                              <Play className="text-white fill-white ml-1.5" size={32} />
                            </div>
                            <div className="px-5 py-2 bg-slate-900/90 border border-white/10 rounded-full text-white text-[10px] font-black uppercase tracking-[0.3em] opacity-0 group-hover/preview:opacity-100 translate-y-2 group-hover/preview:translate-y-0 transition-all duration-500">
                              Click to Start Audit
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Content Column */}
              <div className="w-full lg:w-1/2 space-y-8 px-4">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest">
                    <Briefcase size={14} /> Mission Cycle: {exp.period}
                  </div>
                  <h4 className="text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight">{exp.role}</h4>
                  <div className="flex items-center gap-3 text-2xl text-slate-500 font-bold italic">
                    <div className="w-8 h-px bg-slate-800"></div>
                    <span>{exp.company}</span>
                  </div>
                </div>
                
                <p className="text-slate-400 leading-relaxed text-xl font-light">{exp.description}</p>
                
                <div className="grid gap-4 pt-4">
                  {exp.achievements.map((ach, j) => (
                    <div key={j} className="flex items-start gap-4 group/item">
                      <div className="w-6 h-6 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0 group-hover/item:bg-blue-500 group-hover/item:text-white transition-all mt-1 shadow-lg shadow-blue-500/5">
                        <CheckCircle2 size={12} />
                      </div>
                      <span className="text-slate-300 text-lg font-light group-hover/item:text-blue-400 transition-colors leading-tight">{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;