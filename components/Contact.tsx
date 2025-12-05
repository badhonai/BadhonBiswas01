import React from 'react';
import GlassCard from './GlassCard';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="space-y-10 flex flex-col justify-center">
            <div>
              <span className="text-slate-400 font-bold tracking-[0.2em] text-xs uppercase">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-3 text-slate-900 mb-6">Let's Connect</h2>
              <p className="text-slate-500 text-lg leading-relaxed font-light">
                 I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
            </div>

            <div className="space-y-5">
              <GlassCard className="p-6 flex items-center gap-6 hover:bg-white/80 transition-colors group cursor-default">
                <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-slate-900 border border-slate-100 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Email</h4>
                  <p className="text-slate-900 font-bold text-lg">{DATA.basic_info.email}</p>
                </div>
              </GlassCard>

              <GlassCard className="p-6 flex items-center gap-6 hover:bg-white/80 transition-colors group cursor-default">
                <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-slate-900 border border-slate-100 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Phone</h4>
                   <p className="text-slate-900 font-bold text-lg">{DATA.basic_info.phone}</p>
                </div>
              </GlassCard>

              <GlassCard className="p-6 flex items-center gap-6 hover:bg-white/80 transition-colors group cursor-default">
                <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-slate-900 border border-slate-100 group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Location</h4>
                   <p className="text-slate-900 font-bold text-lg">{DATA.basic_info.location}</p>
                </div>
              </GlassCard>
            </div>
          </div>

          <GlassCard className="p-8 md:p-12 !bg-white/60 border-white/60">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Name</label>
                  <input type="text" className="w-full bg-white border-none rounded-xl p-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all shadow-sm font-medium" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
                  <input type="email" className="w-full bg-white border-none rounded-xl p-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all shadow-sm font-medium" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Subject</label>
                <input type="text" className="w-full bg-white border-none rounded-xl p-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all shadow-sm font-medium" placeholder="Project Inquiry" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Message</label>
                <textarea rows={4} className="w-full bg-white border-none rounded-xl p-4 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all shadow-sm font-medium resize-none" placeholder="How can I help you?"></textarea>
              </div>

              <button type="submit" className="w-full py-5 bg-slate-900 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2 hover:bg-black">
                <Send size={18} /> Send Message
              </button>
            </form>
          </GlassCard>

        </div>
      </div>
    </section>
  );
};

export default Contact;