import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface SectionProps {
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
  index: number;
}

export const Section: React.FC<SectionProps> = ({ title, subtitle, className, children, index }) => {
  return (
    <div 
      className={cn(
        "relative flex h-screen w-full flex-col items-center justify-center px-6 text-center",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        viewport={{ margin: "-20%" }}
        className="max-w-4xl"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mb-4 block font-sans text-sm font-normal uppercase tracking-[4px] text-accent"
        >
          {index === 0 ? "The Beginning" : `Chapter ${index + 1}`}
        </motion.span>
        
        <h2 className="mb-8 text-6xl font-light italic leading-[0.9] tracking-tight md:text-8xl lg:text-9xl text-cream drop-shadow-2xl">
          {title}
        </h2>
        
        {subtitle && (
          <p className="mx-auto max-w-lg font-sans text-lg font-light leading-relaxed text-cream/60 md:text-xl">
            {subtitle}
          </p>
        )}
        
        {children}
      </motion.div>
    </div>
  );
};
