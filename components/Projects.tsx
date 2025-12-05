import React from 'react';
import GlassCard from './GlassCard';
import { Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-20 text-center space-y-3">
          <span className="text-slate-400 font-bold tracking-[0.2em] text-xs uppercase">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Selected Works</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, idx) => (
            <GlassCard key={idx} hoverEffect={true} className="flex flex-col h-full overflow-hidden group border-white/80 !rounded-[2rem]">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 saturate-0 group-hover:saturate-100"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-all duration-500"></div>
                
                {/* Floating Action Buttons */}
                <div className="absolute bottom-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                   {project.live_demo && (
                    <a href={project.live_demo} target="_blank" className="p-3 bg-white text-slate-900 rounded-full shadow-xl hover:scale-110 transition-transform">
                      <ArrowUpRight size={20} />
                    </a>
                   )}
                   {project.github && (
                    <a href={project.github} target="_blank" className="p-3 bg-slate-900 text-white rounded-full shadow-xl hover:scale-110 transition-transform">
                      <Github size={20} />
                    </a>
                   )}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col bg-white/40">
                <h3 className="text-2xl font-bold mb-3 text-slate-900">
                  {project.name}
                </h3>
                <p className="text-slate-500 text-sm mb-8 flex-1 leading-relaxed font-medium">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[11px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-lg bg-white border border-slate-100 text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;