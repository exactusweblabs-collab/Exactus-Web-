'use client';

import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Reveal, LaserLine } from './Reveal';
import Image from 'next/image';
import { useRef } from 'react';

const CASE_STUDIES = [
  {
    title: "Stechelberg",
    tag: "Alpine Tourism",
    summary: "A live alpine destination portal for the Lauterbrunnen Valley — real-time weather, Schilthorn webcams, and an interactive topo hiking map.",
    outcome: "Live weather · Schilthorn webcams · topo hiking map",
    image: "https://media.base44.com/images/public/6a708c1a2e87e294d1a74bda/ce46a6f5d_generated_ccf612c6.png",
    accent: "#2563EB",
    url: "https://stechelberg.base44.app/"
  },
  {
    title: "Val Bavona — Il Silenzio di Pietra",
    tag: "Editorial Tourism",
    summary: "A poetic digital journey through a pre-electric valley of twelve stone nuclei and an eighty-metre waterfall beneath the Basodino glacier.",
    outcome: "Interactive map · twelve-nuclei timeline · live glacier webcam",
    image: "https://picsum.photos/seed/foroglio/1600/1200",
    accent: "#C9A227",
    url: "https://val-bavona-il-silenzio-di-pietra-7b6b1061.base44.app/"
  },
  {
    title: "Gasterntal",
    tag: "Alpine Tourism",
    summary: "A digital odyssey through the wild Kander valley near Kandersteg — a live webcam, an interactive topographic atlas, and a deep-time chronicle of Selden.",
    outcome: "Live Klus timetable · topographic atlas · Selden chronicle",
    image: "https://media.base44.com/images/public/6a70711be468a6f2f3b3fc34/f865b1fe1_generated_a2b19a8e.png",
    accent: "#0EA5E9",
    url: "https://gastern-tal.base44.app/"
  }
];

import { useLanguage } from '@/context/LanguageContext';

export default function Portfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-8 mb-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-emerald" />
                <span className="text-xs uppercase tracking-[0.4em] text-graphite font-semibold">{t.portfolio.badge}</span>
              </div>
              <h2 className="text-[12vw] sm:text-[10vw] lg:text-[120px] font-medium leading-[0.9] tracking-tight">
                {t.portfolio.title.split(' ').map((word, i) => (
                  word === 'Studies.' || word === 'Arbeiten.' ? <span key={i} className="text-emerald italic font-light">{word}</span> : i === 0 ? word : ` ${word}`
                ))}
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-8 flex justify-end gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 flex items-center justify-center border border-white/15 hover:bg-emerald hover:text-carbon transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 flex items-center justify-center border border-white/15 hover:bg-emerald hover:text-carbon transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <LaserLine className="mb-16" />

        <div 
          ref={scrollRef}
          className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {CASE_STUDIES.map((study, i) => (
            <motion.a
              key={study.title}
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover="hover"
              className="shrink-0 w-[88vw] sm:w-[560px] snap-start group"
            >
              <div className="relative aspect-[4/3] bg-charcoal overflow-hidden mb-6">
                <motion.div 
                  variants={{ hover: { scale: 1.05 } }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent opacity-60" />
                <div 
                  className="absolute inset-0 mix-blend-overlay transition-opacity duration-500 opacity-0 group-hover:opacity-50" 
                  style={{ backgroundColor: study.accent }}
                />
                
                <div className="absolute top-6 left-6 px-3 py-1 bg-carbon/80 backdrop-blur-md border border-white/10 text-[10px] tracking-luxe uppercase text-warm-white">
                  {study.tag}
                </div>
                <motion.div 
                  variants={{ hover: { opacity: 1, scale: 1 } }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-emerald text-carbon"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </motion.div>
              </div>

              <h3 className="text-2xl font-display mb-2 text-warm-white group-hover:text-emerald transition-colors">
                {study.title}
              </h3>
              <p className="text-graphite mb-4 line-clamp-2">
                {study.summary}
              </p>
              <p className="text-sm text-emerald font-medium">
                {study.outcome}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
