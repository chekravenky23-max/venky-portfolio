import React, { useState } from 'react';
import { 
  Facebook, 
  MousePointer2, 
  Target, 
  Zap, 
  LayoutDashboard, 
  PieChart, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HelpCircle 
} from 'lucide-react';
import { SERVICES } from '../constants';

const iconMap: Record<string, React.ElementType> = {
  Facebook,
  MousePointer2,
  Target,
  Zap,
  LayoutDashboard,
  PieChart
};

const Services: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SERVICES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="services" className="py-32 bg-brand-navy relative overflow-hidden">
      {/* Decorative background flare */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs mb-4">Our Arsenal</h2>
          <h3 className="text-5xl lg:text-6xl font-display font-bold text-white mb-8">Growth-First <span className="text-blue-500">Solutions</span></h3>
          <p className="text-slate-400 text-xl font-light leading-relaxed">
            High-performance ad management engineered for global efficiency and <span className="text-white font-medium">measurable scale</span>.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-5xl mx-auto group">
          
          {/* Main Slider Window */}
          <div className="overflow-hidden rounded-[40px] border border-slate-800/50 shadow-2xl bg-slate-900/50 backdrop-blur-sm">
            <div 
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {SERVICES.map((service) => {
                const IconComponent = iconMap[service.icon] || HelpCircle;
                return (
                  <div 
                    key={service.id} 
                    className="w-full flex-shrink-0 flex flex-col md:flex-row items-stretch"
                  >
                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-[300px] md:h-auto relative overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                      />
                      <div className="absolute inset-0 bg-blue-900/20"></div>
                      <div className="absolute top-8 left-8 w-16 h-16 premium-gradient rounded-2xl flex items-center justify-center text-white shadow-2xl border border-white/20">
                        <IconComponent size={32} />
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center bg-slate-900/80">
                      <div className="space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
                          Service {service.id} / 06
                        </div>
                        <h4 className="text-4xl font-display font-bold text-white leading-tight">
                          {service.title}
                        </h4>
                        <p className="text-slate-400 leading-relaxed text-lg font-light">
                          {service.description}
                        </p>
                        <div className="pt-4">
                          <button className="flex items-center gap-3 text-white font-bold text-sm uppercase tracking-widest hover:text-blue-400 transition-colors group/btn">
                            System Overview <ArrowRight size={18} className="text-blue-500 group-hover/btn:translate-x-2 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls: Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-6 lg:-left-12 z-20">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-blue-600 hover:scale-110 transition-all shadow-2xl group"
            >
              <ChevronLeft size={24} className="group-active:-translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-6 lg:-right-12 z-20">
            <button 
              onClick={nextSlide}
              className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-blue-600 hover:scale-110 transition-all shadow-2xl group"
            >
              <ChevronRight size={24} className="group-active:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Controls: Dots */}
          <div className="flex justify-center gap-4 mt-12">
            {SERVICES.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="group relative py-2"
              >
                <div className={`h-1.5 transition-all duration-500 rounded-full ${currentIndex === index ? 'w-12 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'w-4 bg-slate-700 group-hover:bg-slate-500'}`}></div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>
    </section>
  );
};

export default Services;