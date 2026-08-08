'use client';

import { Check, ArrowRight } from 'lucide-react';
import { Reveal, LaserLine } from './Reveal';
import { useLanguage } from '@/context/LanguageContext';

export default function Pricing() {
  const { t, language } = useLanguage();

  const TIERS = [
    {
      name: t.pricing.tiers.essential.name,
      price: "490",
      desc: t.pricing.tiers.essential.desc,
      features: [
        "Custom architectural design",
        "Sub-second edge delivery",
        "SEO technical foundation",
        "Mobile-first engineering",
        "2 weeks typical timeline"
      ],
      featured: false,
      cta: t.pricing.cta
    },
    {
      name: t.pricing.tiers.signature.name,
      price: "1,200",
      desc: t.pricing.tiers.signature.desc,
      features: [
        "AI Concierge integration",
        "Real-time booking engine",
        "Multilingual framework",
        "Advanced animations",
        "4 weeks typical timeline",
        "CRM & Email automation"
      ],
      featured: true,
      cta: t.pricing.cta
    },
    {
      name: t.pricing.tiers.enterprise.name,
      price: "Custom",
      desc: t.pricing.tiers.enterprise.desc,
      features: [
        "Bespoke system architecture",
        "Headless CMS implementation",
        "Multi-platform sync",
        "Dedicated account manager",
        "Quarterly strategy audits",
        "Priority 24/7 support"
      ],
      featured: false,
      cta: t.pricing.cta
    }
  ];

  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <Reveal>
            <h2 className="text-4xl lg:text-6xl font-medium">
              {t.pricing.title.split(' ').map((word, i) => (
                word === 'ceilings.' || word === 'Obergrenzen.' ? <span key={i} className="text-emerald">{word}</span> : i === 0 ? word : ` ${word}`
              ))}
            </h2>
          </Reveal>
        </div>

        <LaserLine className="mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TIERS.map((tier, i) => (
            <Reveal 
              key={tier.name} 
              delay={i * 0.1}
              className={`relative p-8 lg:p-10 flex flex-col h-full border ${
                tier.featured 
                  ? 'bg-emerald/5 border-emerald emerald-glow' 
                  : 'bg-charcoal/40 border-white/10'
              }`}
            >
              {tier.featured && (
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-emerald text-carbon px-3 py-1 text-[10px] font-bold tracking-luxe uppercase">
                  {language === 'en' ? 'Most Chosen' : 'Meistgewählt'}
                </div>
              )}
              
              <h3 className="text-2xl font-display mb-2 text-warm-white">{tier.name}</h3>
              <p className="text-sm text-graphite mb-8 leading-relaxed">{tier.desc}</p>
              
              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-xs text-graphite">{language === 'en' ? 'From' : 'Ab'}</span>
                <span className="text-4xl font-display font-medium text-warm-white">
                  {tier.price === 'Custom' ? '' : '€'}{tier.price}
                </span>
              </div>

              <div className="flex-1 space-y-4 mb-12">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald mt-0.5" />
                    <span className="text-sm text-warm-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <a 
                href="#contact"
                className={`w-full py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300 ${
                tier.featured 
                  ? 'bg-emerald text-carbon hover:bg-emerald-deep' 
                  : 'border border-white/15 text-warm-white hover:bg-emerald hover:text-carbon hover:border-emerald'
              }`}>
                {tier.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
