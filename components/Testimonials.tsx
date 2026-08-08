'use client';

import { useState } from 'react';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from './Reveal';

const TESTIMONIALS = [
  {
    quote: "Exactus didn't just build us a website; they engineered a digital operating system. Our direct bookings increased by 42% within the first two months of launching the new portal.",
    author: "Marcello Rossi",
    company: "Hotel General Manager / Alpine Hospitality Group"
  },
  {
    quote: "The AI Concierge is a game-changer. It handles 80% of our evening reservation inquiries instantly, allowing our staff to focus entirely on the dining room experience.",
    author: "Sarah Jenkins",
    company: "Owner & Head Chef / Fine Dining Establishment"
  },
  {
    quote: "As a medical practice, certainty and security are paramount. The architecture Exactus provided is ultra-fast and gives our patients absolute confidence in our digital presence.",
    author: "Dr. Thomas Weber",
    company: "Practice Director / Private Medical Clinic"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 lg:py-32 bg-charcoal/40">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 text-center">
        <Reveal className="mb-16">
          <span className="text-xs tracking-luxe uppercase text-graphite mb-8 block">Testimonials</span>
          <Quote className="w-12 h-12 text-emerald mx-auto mb-10 stroke-[1]" />
        </Reveal>

        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl mx-auto"
            >
              <h3 className="text-2xl lg:text-4xl font-light text-warm-white leading-relaxed mb-10 text-balance">
                &quot;{TESTIMONIALS[index].quote}&quot;
              </h3>
              <div className="space-y-1">
                <p className="text-warm-white font-medium">{TESTIMONIALS[index].author}</p>
                <p className="text-emerald text-sm uppercase tracking-wider">{TESTIMONIALS[index].company}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8">
          <button 
            onClick={prev}
            className="w-11 h-11 flex items-center justify-center border border-white/10 hover:bg-emerald hover:text-carbon transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button 
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 transition-all duration-300 ${index === i ? 'w-8 bg-emerald' : 'w-1.5 bg-white/20'}`}
              />
            ))}
          </div>

          <button 
            onClick={next}
            className="w-11 h-11 flex items-center justify-center border border-white/10 hover:bg-emerald hover:text-carbon transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
