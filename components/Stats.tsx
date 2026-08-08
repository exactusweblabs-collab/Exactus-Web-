'use client';

import { useCountUp } from '@/hooks/use-count-up';
import { Reveal } from './Reveal';

const STATS = [
  { value: 120, suffix: '+', label: 'Projects Engineered', decimals: 0 },
  { value: 99, suffix: '%', label: 'Client Retention', decimals: 0 },
  { value: 0.4, suffix: 's', label: 'Avg. Load Time', decimals: 1 },
  { value: 14, suffix: '', label: 'Industries Served', decimals: 0 },
];

export default function Stats() {
  return (
    <section className="border-y border-white/5 bg-carbon">
      <div className="max-w-[1400px] mx-auto">
        <div className="py-12 px-6 lg:px-10 text-center border-b border-white/5">
          <span className="text-xs tracking-luxe uppercase text-graphite">
            Trusted by businesses that refuse to be ordinary
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {STATS.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix, label, decimals }: { value: number; suffix: string; label: string; decimals: number }) {
  const [ref, count] = useCountUp(value, { decimals });

  return (
    <div ref={ref} className="bg-carbon px-8 py-12 lg:py-16 text-center">
      <div className="text-4xl lg:text-5xl font-display font-medium mb-2 text-warm-white">
        {count}<span className="text-emerald">{suffix}</span>
      </div>
      <div className="text-xs tracking-luxe uppercase text-graphite">
        {label}
      </div>
    </div>
  );
}
