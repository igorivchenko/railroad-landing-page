import { useState } from 'react';
import { motion } from 'motion/react';
import { Compass } from 'lucide-react';
import { navItems } from '@/data';

export default function Header() {
  const [activeRoute, setActiveRoute] = useState('Home');

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 md:px-12 flex flex-row items-center justify-between gap-4 flex-nowrap"
    >
      {/* LOGO */}
      <div id="app-logo" className="flex items-center gap-2 cursor-pointer group shrink-0">
        <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-white transition-transform duration-500 group-hover:rotate-180" />
        <span className="font-semibold text-base sm:text-lg tracking-tight text-white select-none whitespace-nowrap">
          L'Étoile Paris
        </span>
      </div>

      {/* NAVIGATION PILL */}
      <nav
        id="app-nav"
        className="hidden md:flex items-center gap-1 bg-white/4 border border-white/10 px-2 py-1 rounded-full backdrop-blur-md flex-nowrap whitespace-nowrap shrink-0 relative"
      >
        {navItems.map(item => {
          const isActive = activeRoute === item;
          return (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
              onClick={() => setActiveRoute(item)}
              className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 select-none whitespace-nowrap ${
                isActive ? 'text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-white rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item}</span>
            </a>
          );
        })}
      </nav>

      {/* BOOK A CONSULTATION BUTTON */}
      <button
        id="btn-get-started"
        onClick={() => {
          const contactSection = document.getElementById('contact');
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="bg-transparent border border-white/20 hover:border-white hover:bg-white/4 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
      >
        Book Consultation
      </button>
    </motion.header>
  );
}
