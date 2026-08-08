'use client';

import { Zap, Smartphone, Sparkles, Languages, Search, Shield, Server, Wrench } from 'lucide-react';
import { Reveal, LaserLine } from './Reveal';

const BENEFITS = [
  { icon: Zap, title: "Ultra-fast performance", desc: "Sub-second load times that keep visitors engaged and search engines happy." },
  { icon: Smartphone, title: "Mobile-first", desc: "Architected for the mobile-first world, ensuring a flawless experience on every device." },
  { icon: Sparkles, title: "AI-powered support", desc: "Automate your customer service with intelligent agents that never sleep." },
  { icon: Languages, title: "Multilingual", desc: "Reach a global audience with SEO-optimized multilingual architectural frameworks." },
  { icon: Search, title: "SEO Foundation", desc: "Engineered with semantic structure that search engines prioritize and reward." },
  { icon: Shield, title: "Enterprise security", desc: "Hardened digital assets with modern security protocols and continuous monitoring." },
  { icon: Server, title: "Scalable architecture", desc: "Systems built to grow alongside your business without technical bottlenecks." },
  { icon: Wrench, title: "Long-term support", desc: "We remain your partner, ensuring your digital asset evolves with your brand." },
];

export default function WhyExactus() {
  return (
    <section className="py-24 lg:py-32 bg-charcoal/40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-8 mb-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <h2 className="text-4xl lg:text-6xl font-medium">
                Measurable outcomes, not <span className="text-emerald">features.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <LaserLine className="mb-16" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {BENEFITS.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 0.1} className="bg-charcoal/40 hover:bg-carbon p-8 lg:p-10 transition-colors group">
              <benefit.icon className="w-7 h-7 text-emerald mb-8 stroke-[1.5]" />
              <h3 className="text-xl font-display mb-4 text-warm-white">{benefit.title}</h3>
              <p className="text-sm text-graphite leading-relaxed">{benefit.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
