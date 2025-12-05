import React from 'react';
import { ArrowRight, Github, Linkedin, Twitter, Youtube, Facebook, Send } from 'lucide-react';
import GlassCard from './GlassCard';
import { DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-24 lg:pt-0 overflow-hidden">
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-10 animate-fade-in-up">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-100 shadow-sm mx-auto lg:mx-0 hover:shadow-md transition-shadow cursor-default">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Available for work</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 leading-[1] text-balance">
                Badhon <br/> 
                <span className="text-slate-300">Biswas</span>
              </h1>
              <p className="text-lg md:text-2xl text-slate-500 max-w-xl leading-relaxed mx-auto lg:mx-0 font-light text-balance">
                Frontend Engineer & Student. <br/>
                Crafting <span className="text-slate-900 font-medium">minimalist</span>, high-performance digital experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start pt-2">
              <a 
                href="#projects" 
                className="group w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-full font-bold text-sm tracking-wide hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                VIEW PROJECTS
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-10 py-5 rounded-full border border-slate-200 hover:border-slate-400 hover:bg-white transition-all text-slate-700 font-bold text-sm tracking-wide bg-transparent"
              >
                CONTACT ME
              </a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-5 justify-center lg:justify-start pt-6 w-full">
              {[
                { icon: Github, href: DATA.social_links.others.github },
                { icon: Twitter, href: DATA.social_links.others.twitter },
                { icon: Youtube, href: DATA.social_links.others.youtube },
                { icon: Facebook, href: DATA.social_links.meta.facebook },
                { icon: Send, href: DATA.social_links.others.telegram }
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={item.href} 
                  target="_blank" 
                  className="group p-3 rounded-full bg-transparent border border-transparent hover:bg-white hover:shadow-lg hover:border-slate-100 transition-all text-slate-400 hover:text-slate-900"
                >
                  <item.icon size={22} className="transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Visual Composition */}
          <div className="flex-1 relative w-full max-w-[500px] lg:max-w-[600px] animate-float">
             <div className="relative w-full aspect-square flex items-center justify-center">
                
                {/* Clean Glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-200/50 to-gray-100/50 rounded-full blur-[100px]"></div>

                {/* Main Card */}
                <GlassCard className="relative z-10 w-full h-[90%] !rounded-[3rem] overflow-hidden group shadow-2xl bg-white/60 ring-1 ring-white/60">
                    <img 
                      src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?auto=format&fit=crop&q=80&w=800" 
                      alt="Badhon Biswas" 
                      className="w-full h-full object-cover opacity-95 saturate-50 group-hover:saturate-100 transition-all duration-700 group-hover:scale-105"
                    />
                    
                    {/* Minimal Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent"></div>

                    {/* Badge */}
                    <div className="absolute bottom-10 left-8 right-8">
                       <GlassCard className="p-5 !rounded-3xl flex items-center gap-5 bg-white/90 backdrop-blur-md shadow-lg border-none">
                          <div className="w-14 h-14 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-2xl">
                            B
                          </div>
                          <div>
                            <p className="text-slate-900 font-extrabold text-lg">Badhon Biswas</p>
                            <p className="text-slate-500 text-sm font-medium">@badhonai</p>
                          </div>
                       </GlassCard>
                    </div>
                </GlassCard>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;