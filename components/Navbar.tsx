import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'tools', label: 'Tools' },
    { id: 'experience', label: 'Experience' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Contact Bar */}
      <div className={`hidden md:block transition-all duration-300 bg-slate-950/80 border-b border-white/5 py-2 ${isScrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
        <div className="container mx-auto px-6 flex justify-end gap-6">
          <a href="mailto:digitalvenky45@gmail.com" className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-blue-400 transition-colors">
            <Mail size={14} className="text-blue-400" />
            digitalvenky45@gmail.com
          </a>
          <a href="https://wa.me/918374428451" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-blue-400 transition-colors">
            <Phone size={14} className="text-blue-400" />
            +91 8374428451
          </a>
        </div>
      </div>

      <nav className={`transition-all duration-300 ${isScrolled ? 'glass-nav py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">DV</div>
            <span className="text-xl font-display font-bold text-white tracking-tight uppercase">DIGITAL <span className="text-blue-400">VENKY</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 
                  hover:bg-blue-500/10 hover:text-blue-400 
                  ${activeSection === item.id ? 'text-blue-400 bg-blue-500/5' : 'text-slate-300'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('contact')}
              className="ml-4 premium-gradient text-white px-7 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 premium-button-shadow"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-white p-2 bg-slate-900 border border-slate-800 rounded-lg" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-brand-navy border-b border-blue-500/10 transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-screen py-8 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col items-center gap-4 px-6">
            <div className="flex flex-col items-center gap-3 pb-6 border-b border-white/5 w-full">
              <a href="mailto:digitalvenky45@gmail.com" className="text-sm text-slate-400">digitalvenky45@gmail.com</a>
              <a href="https://wa.me/918374428451" target="_blank" rel="noopener noreferrer" className="text-lg text-blue-400 font-bold tracking-wider">8374428451</a>
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`w-full py-3 rounded-xl text-xl font-display font-bold transition-all duration-300
                  hover:bg-blue-500/10 hover:text-blue-400
                  ${activeSection === item.id ? 'text-blue-400 bg-blue-500/5' : 'text-slate-300'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('contact')}
              className="premium-gradient text-white px-8 py-4 rounded-xl text-lg font-bold w-full premium-button-shadow mt-4"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;