'use client';

import { 
  Hotel, UtensilsCrossed, Mountain, Building2, Calculator, 
  Store, Flower2, Scissors, Stethoscope, Globe, Briefcase, Building
} from 'lucide-react';
import { Reveal, LaserLine } from './Reveal';

const INDUSTRIES = [
  { icon: Hotel, name: "Hotels" },
  { icon: UtensilsCrossed, name: "Restaurants" },
  { icon: Mountain, name: "Mountain Lodges" },
  { icon: Building2, name: "Chalets" },
  { icon: Building, name: "Construction" },
  { icon: Calculator, name: "Accountants" },
  { icon: Store, name: "Retail Stores" },
  { icon: Flower2, name: "Florists" },
  { icon: Scissors, name: "Hair Salons" },
  { icon: Stethoscope, name: "Medical Practices" },
  { icon: Globe, name: "Tourism" },
  { icon: Briefcase, name: "Professional Services" },
];

export default function Industries() {
  return (
    <section className="py-24 lg:py-32 bg-charcoal/40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-8 mb-16">
          <div className="col-span-12">
            <Reveal>
              <h2 className="text-4xl lg:text-6xl font-medium">
                Built for the businesses we <span className="text-emerald">understand.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <LaserLine className="mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.name} delay={i * 0.05} className="bg-charcoal/40 hover:bg-carbon aspect-square flex flex-col items-center justify-center p-6 transition-colors group">
              <industry.icon className="w-7 h-7 text-graphite group-hover:text-emerald transition-colors stroke-[1.5] mb-4" />
              <span className="text-xs font-medium text-graphite group-hover:text-warm-white transition-colors text-center">
                {industry.name}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
