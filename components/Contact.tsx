import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Instagram, Youtube, Send, CheckCircle2, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs mb-4">Connection</h2>
              <h3 className="text-6xl font-display font-bold text-white mb-8">Let's <br/><span className="text-blue-500">Scale</span> Up.</h3>
              <p className="text-slate-400 text-xl font-light leading-relaxed">
                Unlock the next level of your brand's growth. Let's discuss your targets and how my performance systems can hit them.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group p-4 rounded-3xl hover:bg-slate-900/50 transition-all border border-transparent hover:border-white/5">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500 border border-slate-800 group-hover:border-blue-500/40 transition-all shadow-xl">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1">Electronic Mail</div>
                  <a href="mailto:digitalvenky45@gmail.com" className="text-white text-lg font-bold hover:text-blue-400 transition-colors">digitalvenky45@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group p-4 rounded-3xl hover:bg-slate-900/50 transition-all border border-transparent hover:border-white/5">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500 border border-slate-800 group-hover:border-blue-500/40 transition-all shadow-xl">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1">Direct Line</div>
                  <a href="https://wa.me/918374428451" target="_blank" rel="noopener noreferrer" className="text-white text-lg font-bold hover:text-blue-400 transition-colors">+91 8374428451</a>
                </div>
              </div>

              {/* Base of Operations with Integrated Mini-Map */}
              <div className="group p-4 rounded-[32px] bg-slate-900/40 border border-white/5 space-y-6 hover:border-blue-500/20 transition-all shadow-2xl">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500 border border-slate-800 group-hover:border-blue-500/40 transition-all shadow-xl shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div className="pt-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1">Base of Operations</div>
                    <div className="text-white text-lg font-bold leading-tight">Nijalapur, Mahabubnagar</div>
                    <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Telangana, India</div>
                  </div>
                </div>
                
                {/* Compact Styled Map Box */}
                <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-slate-800 shadow-inner group-hover:border-blue-500/30 transition-all duration-700">
                  <iframe 
                    title="Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15291.80237936173!2d77.92646635!3d16.35123455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb9f7823521d00d%3A0xe96c4a8f9d0c644d!2sNijalapur%2C%20Telangana%20509210!5e0!3m2!1sen!2sin!4v1710250000000!5m2!1sen!2sin"
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.1)' }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                  ></iframe>
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/40 to-transparent"></div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5">
              <div className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em] mb-6 ml-1">Connect on Socials</div>
              <div className="flex gap-4">
                <a href="https://www.youtube.com/c/NLIGHTTV" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-600 transition-all shadow-xl">
                  <Youtube size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all shadow-xl">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 transition-all shadow-xl">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-10 md:p-16 rounded-[50px] shadow-2xl relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px] rounded-full -z-10 group-hover:bg-blue-600/10 transition-all"></div>
            
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 animate-fade-in">
                <div className="w-24 h-24 premium-gradient rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-4xl font-display font-bold text-white">Inquiry Received</h4>
                <p className="text-slate-400 text-lg font-light max-w-xs">I've received your brief. Expect a professional response within 12-24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Identity</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Full Name"
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Communication</label>
                    <input 
                      type="email" 
                      required
                      placeholder="Email Address"
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Objectives</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer">
                    <option>Scale Meta Ads Account</option>
                    <option>Google Ads Optimization</option>
                    <option>Full Performance Audit</option>
                    <option>Lead Gen Ecosystem Build</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">The Mission</label>
                  <textarea 
                    rows={5} 
                    required
                    placeholder="Tell me about your revenue targets and current roadblocks..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all resize-none"
                    defaultValue={`I'm interested in scaling my current ad account...`}
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full premium-gradient text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-95 premium-button-shadow"
                >
                  Send Mission Brief <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;