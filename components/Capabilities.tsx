'use client';

import { 
  CreditCard, Calendar, Mail, MessageSquare, BarChart3, Globe2, 
  ShoppingCart, Database, Webhook, Cloud, Lock, Workflow, Plug
} from 'lucide-react';
import { Reveal, LaserLine } from './Reveal';

const INTEGRATIONS = [
  { icon: CreditCard, label: "Payments" },
  { icon: Calendar, label: "Bookings" },
  { icon: Mail, label: "Email" },
  { icon: MessageSquare, label: "Messaging" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Globe2, label: "Maps" },
  { icon: ShoppingCart, label: "Commerce" },
  { icon: Database, label: "Databases" },
  { icon: Webhook, label: "Webhooks" },
  { icon: Cloud, label: "Cloud Storage" },
  { icon: Lock, label: "Auth" },
  { icon: Workflow, label: "Automation" },
];

const FEATURES = [
  "Conversational AI assistants trained on your business",
  "Real-time reservations, scheduling & deposits",
  "Multilingual experiences for global audiences",
  "Secure payments & checkout flows",
  "CRM, email & marketing automation sync",
  "Live analytics & conversion dashboards",
  "Headless CMS for editorial control",
  "Edge-cached, sub-second performance"
];

export default function Capabilities() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 mb-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-10 bg-emerald" />
                <span className="text-xs tracking-luxe uppercase text-graphite">Integrations & Capabilities</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-medium">
                Beyond what most websites <span className="text-emerald">can do.</span>
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:text-right">
            <Reveal delay={0.2}>
              <p className="text-lg text-graphite max-w-xl lg:ml-auto">
                Your website isn&apos;t a brochure — it&apos;s the operating system of your business online. We wire it to everything that matters.
              </p>
            </Reveal>
          </div>
        </div>

        <LaserLine className="mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 grid grid-cols-3 sm:grid-cols-4 gap-px bg-white/5">
            {INTEGRATIONS.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.05} className="bg-charcoal/40 hover:bg-carbon flex flex-col items-center justify-center p-6 transition-colors group aspect-square">
                <item.icon className="w-6 h-6 text-graphite group-hover:text-emerald transition-colors stroke-[1.5] mb-3" />
                <span className="text-[10px] uppercase tracking-wider text-graphite group-hover:text-warm-white transition-colors">
                  {item.label}
                </span>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="flex items-center gap-3 mb-10">
                <Plug className="w-5 h-5 text-emerald" />
                <span className="text-xs tracking-luxe uppercase text-warm-white font-medium">Engineered In</span>
              </div>
              <div className="space-y-6">
                {FEATURES.map((feature, i) => (
                  <Reveal key={feature} delay={i * 0.1} className="flex items-start gap-4">
                    <div className="mt-1.5 w-4 h-4 border border-emerald flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-emerald" />
                    </div>
                    <span className="text-lg text-warm-white/90 leading-tight">
                      {feature}
                    </span>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
