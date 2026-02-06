import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-navy pt-32 pb-12 border-t border-white/5 relative">
      <div className="container mx-auto px-6 text-center">
        <div className="flex flex-col items-center gap-12 mb-20">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={scrollToTop}>
            <div className="w-12 h-12 premium-gradient rounded-2xl flex items-center justify-center font-bold text-white text-lg shadow-2xl group-hover:scale-110 transition-transform">DV</div>
            <span className="text-3xl font-display font-bold text-white tracking-tighter uppercase">DIGITAL <span className="text-blue-500">VENKY</span></span>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            <a href="#about" className="text-slate-500 hover:text-blue-400 transition-colors text-sm font-bold uppercase tracking-[0.2em]">About</a>
            <a href="#services" className="text-slate-500 hover:text-blue-400 transition-colors text-sm font-bold uppercase tracking-[0.2em]">Services</a>
            <a href="#portfolio" className="text-slate-500 hover:text-blue-400 transition-colors text-sm font-bold uppercase tracking-[0.2em]">Portfolio</a>
            <a href="#experience" className="text-slate-500 hover:text-blue-400 transition-colors text-sm font-bold uppercase tracking-[0.2em]">Experience</a>
            <a href="#contact" className="text-slate-500 hover:text-blue-400 transition-colors text-sm font-bold uppercase tracking-[0.2em]">Contact</a>
          </nav>

          <button 
            onClick={scrollToTop}
            className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center text-slate-500 hover:text-blue-400 hover:border-blue-500/40 transition-all group shadow-2xl"
          >
            <ArrowUp size={28} className="group-hover:-translate-y-2 transition-transform duration-500" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-12 border-t border-white/5">
          <p className="text-slate-600 text-[10px] tracking-[0.5em] uppercase font-bold">
            © {new Date().getFullYear()} DIGITAL VENKY — PERFORMANCE ARCHITECT
          </p>
          <div className="flex gap-8 text-[10px] text-slate-600 uppercase font-bold tracking-[0.3em]">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
      
      {/* Footer Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-32 bg-blue-600/5 blur-[100px] rounded-full -z-10"></div>
    </footer>
  );
};

export default Footer;