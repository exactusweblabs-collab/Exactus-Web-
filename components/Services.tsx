'use client';

import { useState } from 'react';
import { Reveal, LaserLine } from './Reveal';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Business Websites",
    desc: "A high-performance digital presence engineered to convert luxury prospects into loyal clients.",
    detail: "We focus on ultra-fast loading times, SEO foundations, and conversion-optimized layouts tailored for professional service firms and boutique consultancies."
  },
  {
    title: "Hotel Websites",
    desc: "Immersive digital experiences that capture the essence of luxury hospitality and drive direct bookings.",
    detail: "High-resolution visual storytelling paired with seamless integration of property management systems and real-time availability displays."
  },
  {
    title: "Restaurant Websites",
    desc: "Editorial-grade web design for fine dining establishments that demand a digital atmosphere as refined as their cuisine.",
    detail: "Live menu management, interactive reservation flows, and location-aware performance optimized for the modern mobile diner."
  },
  {
    title: "AI Assistants",
    desc: "Custom-trained concierge agents that serve your customers instantly, in any language, 24/7.",
    detail: "We integrate state-of-the-art Large Language Models directly into your site, trained specifically on your business data and brand voice."
  },
  {
    title: "Booking Systems",
    desc: "Custom scheduling engines that handle deposits, cancellations, and real-time calendar synchronization.",
    detail: "Bypass generic platforms and high commissions with a custom-engineered booking engine owned entirely by your business."
  },
  {
    title: "SEO Foundations",
    desc: "Technical architecture designed from day one to dominate search rankings for high-value keywords.",
    detail: "We go beyond keywords, optimizing core web vitals, semantic structure, and edge-delivery speeds that search engines prioritize."
  },
  {
    title: "Website Maintenance",
    desc: "White-glove support ensuring your digital asset remains secure, fast, and up-to-date while you run your business.",
    detail: "Continuous monitoring, priority updates, and ongoing performance tuning to ensure your site stays at the global standard."
  },
  {
    title: "Digital Strategy",
    desc: "A roadmap for businesses ready to transition from a simple website to a full digital operating system.",
    detail: "We analyze your business bottlenecks and engineer automated workflows that connect your website to your CRM, email, and internal tools."
  }
];

import { useLanguage } from '@/context/LanguageContext';

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-8 mb-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-emerald" />
                <span className="text-xs uppercase tracking-[0.4em] text-graphite font-semibold">{t.services.badge}</span>
              </div>
              <h2 className="text-[12vw] sm:text-[10vw] lg:text-[120px] font-medium leading-[0.9] tracking-tight">
                {t.services.title.split('<br />').map((line, i) => (
                  <span key={i}>
                    {line.split(' ').map((word, j) => (
                      word === 'Capabilities.' || word === 'Kompetenzen.' ? <span key={j} className="text-emerald italic font-light">{word}</span> : j === 0 ? word : ` ${word}`
                    ))}
                    {i === 0 && <br />}
                  </span>
                ))}
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:text-right">
            <Reveal delay={0.2}>
              <p className="text-lg text-graphite max-w-xl lg:ml-auto">
                We combine architectural precision with high-performance engineering to build digital assets that outperform and outlast.
              </p>
            </Reveal>
          </div>
        </div>

        <LaserLine className="mb-8" />

        <div className="divide-y divide-white/5">
          {SERVICES.map((service, i) => (
            <div key={service.title} className="group">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-8 lg:py-12 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-8">
                  <span className="text-xs font-mono text-graphite w-8">0{i + 1}</span>
                  <span className={`text-2xl lg:text-4xl font-display transition-colors ${openIndex === i ? 'text-emerald' : 'text-warm-white group-hover:text-emerald'}`}>
                    {service.title}
                  </span>
                </div>
                <div className={`p-2 border border-white/10 transition-colors ${openIndex === i ? 'bg-emerald text-carbon border-emerald' : 'text-graphite group-hover:text-warm-white'}`}>
                  {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as any }}
                    className="overflow-hidden"
                  >
                    <div className="pl-16 lg:pl-32 pr-4 pb-12 max-w-4xl">
                      <p className="text-xl text-warm-white/90 mb-4 leading-relaxed">
                        {service.desc}
                      </p>
                      <p className="text-graphite leading-relaxed">
                        {service.detail}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
