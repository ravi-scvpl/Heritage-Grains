import React from 'react';
import { motion } from 'motion/react';

export const Navbar: React.FC = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 z-50 flex w-full items-center justify-between px-8 py-10 md:px-16"
    >
      <div className="flex items-center gap-2">
        <span className="font-serif text-2xl font-bold tracking-[2px] text-accent uppercase border-bottom-2 border-accent pb-1">
          Heritage Grains
        </span>
      </div>
      
      <div className="hidden items-center gap-8 md:flex">
        {['Heritage', 'Journey', 'Global', 'Emotion'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/40 transition-colors hover:text-accent"
          >
            {item}
          </a>
        ))}
      </div>
      
      <button className="bg-accent text-primary px-10 py-4 font-sans text-[12px] font-bold uppercase tracking-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 active:scale-95">
        Explore Our Range
      </button>
    </motion.nav>
  );
};
