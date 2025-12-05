import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden text-slate-900 font-sans">
      
      {/* Background Blobs (Pure White & Subtle Gray) */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-white">
        {/* Very subtle moving gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-slate-100/60 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-gray-50/80 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[900px] h-[900px] bg-slate-50/60 rounded-full blur-[130px] animate-blob animation-delay-4000"></div>
        
        {/* Noise texture for premium feel */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        
        <main className="flex flex-col gap-0">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <footer className="py-12 text-center text-slate-400 text-sm bg-transparent border-t border-slate-100">
          <div className="container mx-auto">
            <p className="font-medium tracking-wide">© {new Date().getFullYear()} Badhon Biswas. Crafted with ❤️ & Code.</p>
          </div>
        </footer>

        <AIChat />
      </div>
    </div>
  );
};

export default App;