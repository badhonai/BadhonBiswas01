import React from 'react';
import GlassCard from './GlassCard';
import { DATA } from '../constants';
import { Code, PenTool, Database, Laptop, Layers, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-3">
          <span className="text-slate-400 font-bold tracking-[0.2em] text-xs uppercase">Bio & Skills</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Who is Badhon?</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-16">
           <GlassCard className="p-10 md:p-14 flex flex-col justify-center bg-white/60">
              <h3 className="text-3xl font-bold text-slate-900 mb-8">About Me</h3>
              <div className="space-y-6 text-slate-600 text-lg font-light leading-relaxed">
                <p>
                  I am a passionate <span className="font-semibold text-slate-900">Frontend Engineer</span> and student based in {DATA.basic_info.location}. 
                  My journey involves mastering modern web technologies while exploring the creative side of digital media.
                </p>
                <p>
                  I love building clean, responsive interfaces that feel natural to use. Whether it's a pixel-perfect React app or a cinematic video edit, I aim for perfection in every detail.
                </p>
                <div className="pt-4">
                  <span className="font-cursive text-slate-400 text-sm">Always learning, always creating.</span>
                </div>
              </div>
           </GlassCard>

           <div className="grid grid-cols-1 gap-6" id="skills">
              {/* Web Dev */}
              <GlassCard className="p-8 hover:bg-white/80 transition-colors">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-slate-100 rounded-2xl text-slate-900"><Laptop size={24} /></div>
                    <h4 className="font-bold text-xl text-slate-900">Web Development</h4>
                 </div>
                 <div className="flex flex-wrap gap-2.5">
                    {DATA.skills.web_development.map((skill) => (
                      <span key={skill} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-sm font-medium text-slate-600 shadow-sm hover:shadow-md transition-shadow cursor-default">
                        {skill}
                      </span>
                    ))}
                 </div>
              </GlassCard>

              {/* Design & Media */}
              <GlassCard className="p-8 hover:bg-white/80 transition-colors">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-slate-100 rounded-2xl text-slate-900"><Layers size={24} /></div>
                    <h4 className="font-bold text-xl text-slate-900">Design & Media</h4>
                 </div>
                 <div className="flex flex-wrap gap-2.5">
                    {DATA.skills.design_media.map((skill) => (
                      <span key={skill} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-sm font-medium text-slate-600 shadow-sm hover:shadow-md transition-shadow cursor-default">
                        {skill}
                      </span>
                    ))}
                    {DATA.skills.video_editing_tools.map((skill) => (
                      <span key={skill} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-sm font-medium text-slate-600 shadow-sm hover:shadow-md transition-shadow cursor-default">
                        {skill}
                      </span>
                    ))}
                 </div>
              </GlassCard>

              {/* Tools & DB */}
              <GlassCard className="p-8 hover:bg-white/80 transition-colors">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-slate-100 rounded-2xl text-slate-900"><Zap size={24} /></div>
                    <h4 className="font-bold text-xl text-slate-900">Tools & Database</h4>
                 </div>
                 <div className="flex flex-wrap gap-2.5">
                    {[...DATA.skills.tools_platforms, ...DATA.skills.database].map((skill) => (
                      <span key={skill} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-sm font-medium text-slate-600 shadow-sm hover:shadow-md transition-shadow cursor-default">
                        {skill}
                      </span>
                    ))}
                 </div>
              </GlassCard>
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;