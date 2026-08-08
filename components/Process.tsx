'use client';

import { Reveal, LaserLine } from './Reveal';
import { motion } from 'motion/react';

const STEPS = [
  { id: "01", title: "Discover", desc: "We analyze your business bottlenecks and identify hidden opportunities for digital growth." },
  { id: "02", title: "Strategy", desc: "A tailored architectural roadmap engineered for measurable outcomes and global standards." },
  { id: "03", title: "Design", desc: "Editorial-grade visuals that capture your brand essence with quiet luxury and precision." },
  { id: "04", title: "Development", desc: "High-performance engineering with sub-second delivery and scalable technical architecture." },
  { id: "05", title: "Testing", desc: "Rigorous quality assurance across every device, browser, and network condition." },
  { id: "06", title: "Launch", desc: "Strategic deployment and transition to your new high-performance digital asset." },
  { id: "07", title: "Support", desc: "Continuous monitoring and priority updates to ensure your site stays at the peak." },
  { id: "08", title: "Growth", desc: "Ongoing analysis and optimization to evolve your digital presence as your business grows." },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <Reveal>
            <h2 className="text-4xl lg:text-6xl font-medium">
              A journey engineered for <span className="text-emerald">certainty.</span>
            </h2>
          </Reveal>
        </div>

        <LaserLine className="mb-16" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {STEPS.map((step, i) => (
            <Reveal 
              key={step.id} 
              delay={i * 0.1} 
              className="group relative min-h-[220px] flex flex-col bg-carbon hover:bg-charcoal/60 p-8 lg:p-10 transition-colors"
            >
              <span className="text-emerald font-mono mb-6">{step.id}</span>
              <h3 className="text-xl font-display mb-4 text-warm-white">{step.title}</h3>
              <p className="text-sm text-graphite leading-relaxed">{step.desc}</p>
              
              <div className="absolute bottom-0 left-0 h-px w-0 bg-emerald transition-all duration-700 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
