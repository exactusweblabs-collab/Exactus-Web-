'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as any;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

export const Reveal = ({ 
  children, 
  delay = 0, 
  y = 28, 
  className = "", 
  once = true 
}: RevealProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerReveal = ({ 
  children, 
  staggerDelay = 0.1, 
  className = "" 
}: { 
  children: ReactNode[]; 
  staggerDelay?: number; 
  className?: string 
}) => {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * staggerDelay}>
          {child}
        </Reveal>
      ))}
    </div>
  );
};

export const LaserLine = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative h-px w-full overflow-hidden ${className}`}>
      <motion.div
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, ease: EASE }}
        className="h-full w-full bg-emerald/40"
      />
    </div>
  );
};
