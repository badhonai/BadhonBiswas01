import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6">
        <div
          className={`
            flex items-center justify-between px-8 py-4
            ${scrolled 
              ? 'bg-white/80 backdrop-blur-2xl border border-white/40 shadow-buttery' 
              : 'bg-transparent border border-transparent'}
            rounded-full transition-all duration-500
          `}
        >
          {/* Logo */}
          <a href="#" className="text-2xl font-extrabold tracking-tighter text-slate-900">
            Badhon<span className="text-slate-400">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-6 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-white/60 rounded-full transition-all duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-900 p-2 hover:bg-white rounded-full transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isOpen && (
          <div className="md:hidden mt-4 p-4 bg-white/95 backdrop-blur-2xl border border-white/50 rounded-[2rem] shadow-2xl animate-fade-in-up">
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-6 py-4 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-2xl transition-all font-bold text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;