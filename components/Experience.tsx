import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import GlassCard from './GlassCard';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-10">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <div className="space-y-8">
            {EXPERIENCE.map((exp) => (
               <GlassCard key={exp.id} className="p-8 flex flex-col md:flex-row gap-8 items-start md:items-center hover:bg-white/70 transition-colors group">
                  <div className={`p-5 rounded-2xl shadow-sm bg-white text-slate-900 border border-slate-100 group-hover:scale-110 transition-transform duration-500`}>
                    {exp.role.includes('Student') ? <GraduationCap size={28} /> : <Briefcase size={28} />}
                  </div>
                  <div className="flex-1 w-full">
                     <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                        <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                        <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-900 text-white w-max mt-2 md:mt-0">{exp.period}</span>
                     </div>
                     <p className="text-slate-500 font-semibold text-sm mb-4">{exp.company}</p>
                     <p className="text-slate-600 text-base leading-relaxed font-light">{exp.description}</p>
                  </div>
               </GlassCard>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;