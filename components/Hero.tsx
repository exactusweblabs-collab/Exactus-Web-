'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { t } = useLanguage();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scaleParallax = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="top" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://picsum.photos/seed/exactus-hero/1920/1080?grayscale"
          alt="Architectural structure"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon/70 via-carbon/60 to-carbon" />
        <div className="absolute inset-0 grain opacity-40" />
      </motion.div>

      {/* Mouse Tracked Radial Glow */}
      <div 
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, hsla(165, 100%, 39%, 0.16), transparent 70%)`
        }}
      />

      {/* Content */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 max-w-[1400px] mx-auto px-6 lg:px-10 w-full grid grid-cols-1 md:grid-cols-12 gap-0"
      >
        <div className="md:col-span-8 py-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-px w-12 bg-emerald" />
            <span className="text-xs uppercase tracking-[0.4em] text-graphite">{t.hero.studio}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[12vw] sm:text-[10vw] lg:text-[144px] leading-[0.9] font-medium mb-12 tracking-tight"
          >
            {t.hero.headline.split(' ').map((word, i) => (
              word === 'Excellence.' || word === 'Exzellenz.' ? <span key={i} className="text-emerald italic font-light">{word}</span> : i === 0 ? word : ` ${word}`
            ))}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-md text-lg text-graphite mb-14 leading-relaxed font-light"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <LinkWithHover 
              href="#contact" 
              className="bg-emerald text-carbon px-10 py-5 uppercase tracking-wider font-semibold"
            >
              {t.hero.ctaPrimary}
            </LinkWithHover>
            <LinkWithHover 
              href="#work" 
              className="border border-white/15 px-10 py-5 uppercase tracking-wider font-semibold text-warm-white hover:bg-white/5"
            >
              {t.hero.ctaSecondary}
            </LinkWithHover>
          </motion.div>
        </div>

        {/* Right Side Stats & Decor */}
        <div className="hidden md:flex md:col-span-4 border-l border-white/5 flex-col relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-20 right-[-100px] w-full h-[500px] border border-white/10 rotate-12" />
            <div className="absolute top-40 right-[-50px] w-full h-[500px] border border-emerald/20 rotate-12" />
          </div>

          <div className="mt-auto p-12 bg-charcoal/80 backdrop-blur-md border-t border-white/5">
            <div className="space-y-12">
              <Reveal delay={0.5}>
                <div className="text-4xl font-light mb-1">120<span className="text-emerald">+</span></div>
                <div className="text-[10px] uppercase tracking-widest text-graphite">{t.hero.stats.projects}</div>
              </Reveal>
              <Reveal delay={0.6}>
                <div className="text-4xl font-light mb-1">0.4s</div>
                <div className="text-[10px] uppercase tracking-widest text-graphite">{t.hero.stats.loadTime}</div>
              </Reveal>
              <Reveal delay={0.7}>
                <div className="text-4xl font-light mb-1">14</div>
                <div className="text-[10px] uppercase tracking-widest text-graphite">{t.hero.stats.industries}</div>
              </Reveal>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald/40 to-transparent" />

    </section>
  );
}

function LinkWithHover({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  return (
    <motion.a
      href={href}
      whileHover="hover"
      className={`group px-8 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-all duration-300 ${className}`}
    >
      {children}
      <motion.span
        variants={{
          hover: { x: 3, y: -3 }
        }}
      >
        <ArrowUpRight className="w-4 h-4" />
      </motion.span>
    </motion.a>
  );
}
