import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Tools from './components/Tools';
import Experience from './components/Experience';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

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