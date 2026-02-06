import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Services from './components/Services.tsx';
import Tools from './components/Tools.tsx';
import Experience from './components/Experience.tsx';
import CaseStudies from './components/CaseStudies.tsx';
import Testimonials from './components/Testimonials.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';

function App() {
  return (
    <div className="min-h-screen bg-brand-navy text-slate-200 font-sans selection:bg-blue-500 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Tools />
        <Experience />
        <CaseStudies />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      
      {/* Dynamic Background Noise/Texture */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.04] mix-blend-overlay bg-texture"></div>
    </div>
  );
}

export default App;