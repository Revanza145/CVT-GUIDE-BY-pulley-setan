import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, Settings } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b',
        isScrolled 
          ? 'bg-neutral-950/95 backdrop-blur-md py-4 border-neutral-900 shadow-xl' 
          : 'bg-transparent py-6 border-white/5'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between gap-6">
        {/* Logo and Brand Title */}
        <a href="#home" className="flex flex-col sm:flex-row sm:items-baseline select-none gap-0.5 sm:gap-1.5">
          <span className="text-xl sm:text-2xl font-black tracking-tighter italic text-red-600 uppercase font-tech leading-none">
            CVT GUIDE
          </span>
          <span className="text-[10px] sm:text-[11px] text-neutral-400 font-mono tracking-wider mt-0.5 sm:mt-0 leading-none normal-case">
            bypulleysetan
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-300">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-red-500 transition-colors py-1.5 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="#rekomendasi-setup"
            className="px-5 py-2.5 bg-red-600 text-white text-[10px] uppercase font-tech tracking-wider hover:bg-white hover:text-black transition-all rounded-lg shadow-md flex items-center gap-1.5"
          >
            <Settings size={12} />
            <span>Setup Kirian</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-[71px] left-0 right-0 bottom-0 bg-neutral-950 z-40 md:hidden p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col gap-4 pt-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-black text-neutral-100 italic tracking-tighter flex items-center justify-between group py-2 border-b border-neutral-900 hover:text-red-500 transition-colors"
                >
                  {link.label}
                  <ChevronRight size={16} className="text-red-600 group-hover:translate-x-2 transition-transform" />
                </a>
              ))}
            </div>

            {/* Mobile Footer Area */}
            <div className="mt-8 border-t border-neutral-900 pt-6 space-y-4 pb-4">
              <a
                href="#rekomendasi-setup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 bg-red-600 text-white text-[11px] uppercase font-tech tracking-widest font-bold rounded-xl text-center flex items-center justify-center gap-2"
              >
                <Settings size={14} />
                <span>Rekomendasi Setup</span>
              </a>
              <p className="text-[9px] text-center text-neutral-500 uppercase tracking-widest font-tech">
                Learn • Maintain • Optimize Your CVT
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
