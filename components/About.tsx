import React from 'react';

const About: React.FC = () => {
  const expertisePoints = [
    { 
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=200&h=200",
      title: 'Meta Ads Master',
      text: 'Architecting high-performance campaigns on FB & IG with pixel-perfect tracking and scalable creative frameworks.'
    },
    { 
      image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=200&h=200",
      title: 'Search Dominance',
      text: 'Precision-targeted Google Ads that capture intent and turn searching consumers into loyal brand customers.'
    },
    { 
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=200&h=200",
      title: 'Omnichannel Strategy',
      text: 'Connecting the dots between paid social, search, and organic reach to create a unified growth engine.'
    }
  ];

  return (
    <section id="about" className="py-32 bg-slate-950/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
             <div className="aspect-[4/5] rounded-[40px] bg-slate-900 border border-blue-500/10 p-4 overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800" 
                  alt="Venky - Marketing Strategist" 
                  className="w-full h-full object-cover rounded-[30px] grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-700"></div>
             </div>
             
             {/* Floating Experience Badge */}
             <div className="absolute -bottom-8 -right-8 bg-slate-900 border border-blue-500/40 p-8 rounded-[32px] shadow-2xl backdrop-blur-xl">
                <div className="text-5xl font-extrabold text-blue-500 mb-1 leading-none">2+</div>
                <div className="text-[10px] text-white uppercase font-bold tracking-[0.2em] leading-tight">Years Of<br/>Performance<br/>Excellence</div>
             </div>
             
             {/* Decorative lines */}
             <div className="absolute -top-10 -left-10 w-32 h-32 border-t-2 border-l-2 border-blue-500/20 rounded-tl-3xl"></div>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="text-blue-500 font-bold tracking-[0.3em] uppercase text-xs mb-4">The Strategist</h2>
              <h3 className="text-5xl lg:text-6xl font-display font-bold text-white mb-8 leading-[1.15]">I turn data into <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8">scalable profits</span>.</h3>
              <p className="text-slate-400 text-xl leading-relaxed font-light">
                Performance marketing isn't just about spending money; it's about <span className="text-white font-medium">engineering ROI</span>. With a deep background in social ads and lead generation, I bridge the gap between human psychology and data analytics.
              </p>
            </div>

            <div className="space-y-6">
              {expertisePoints.map((item, i) => (
                <div key={i} className="flex gap-6 group items-center p-4 rounded-2xl hover:bg-white/5 border border-transparent hover:border-blue-500/10 transition-all">
                  <div className="shrink-0 w-20 h-20 rounded-2xl overflow-hidden border border-slate-800 group-hover:border-blue-500/40 transition-all shadow-xl">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed font-light">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;