'use client';

import { useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, LaserLine } from './Reveal';

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "A standard Essential project typically takes 3–5 weeks. More complex Signature implementations featuring AI Concierge, multilingual frameworks, or custom booking systems generally require 6–10 weeks."
  },
  {
    q: "What is the typical cost of an Exactus website?",
    a: "Our architectural projects start at €2,900. However, every project is uniquely engineered for the specific bottlenecks of your business. We provide tailored proposals after our initial consultation."
  },
  {
    q: "Can you integrate AI into my existing website?",
    a: "While we prefer building on our high-performance architectural foundation, we can often engineer custom AI Concierge layers for existing enterprise websites if the underlying technology permits."
  },
  {
    q: "Do you offer ongoing maintenance?",
    a: "Yes. Our white-glove maintenance plans ensure your digital asset remains secure, edge-optimized, and continuously updated so you can focus entirely on running your business."
  },
  {
    q: "Will my website rank on Google?",
    a: "Technical SEO is built into the foundation of every Exactus project. We optimize semantic structure, core web vitals, and delivery speeds—the primary factors search engines reward today."
  },
  {
    q: "Is the booking system commission-free?",
    a: "Entirely. We engineer custom booking and reservation engines owned by you. Unlike third-party platforms, we do not take a percentage of your revenue—ever."
  },
  {
    q: "How many revisions are included?",
    a: "Our process is engineered for certainty. We work in architectural phases, meaning we don't 'count' revisions but rather move through collaborative milestones until the standard of excellence is met."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-charcoal/40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <Reveal>
            <h2 className="text-4xl lg:text-6xl font-medium">
              Questions, <span className="text-emerald">answered.</span>
            </h2>
          </Reveal>
        </div>

        <LaserLine className="mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-8 divide-y divide-white/10">
            {FAQS.map((faq, i) => (
              <div key={faq.q} className="group">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full py-6 flex items-center justify-between text-left group"
                >
                  <span className={`text-lg lg:text-2xl font-display transition-colors ${openIndex === i ? 'text-emerald' : 'text-warm-white group-hover:text-emerald'}`}>
                    {faq.q}
                  </span>
                  <div className={`p-1.5 border border-white/10 transition-colors ${openIndex === i ? 'bg-emerald text-carbon border-emerald' : 'text-graphite group-hover:text-warm-white'}`}>
                    {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pr-12">
                        <p className="text-graphite leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <Reveal delay={0.2}>
              <div className="p-8 border border-white/10 bg-carbon flex flex-col gap-6">
                <h3 className="text-2xl font-display text-warm-white">Still have questions?</h3>
                <p className="text-sm text-graphite leading-relaxed">
                  Every business bottleneck is unique. Let&apos;s talk through your specific requirements and engineer the right digital solution.
                </p>
                <a 
                  href="#contact"
                  className="flex items-center justify-center gap-2 py-4 bg-emerald text-carbon text-sm font-medium hover:bg-emerald-deep transition-all"
                >
                  Book a consultation
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
