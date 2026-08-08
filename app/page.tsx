'use client';

import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import WhyExactus from '@/components/WhyExactus';
import Portfolio from '@/components/Portfolio';
import AIDemo from '@/components/AIDemo';
import Capabilities from '@/components/Capabilities';
import Industries from '@/components/Industries';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-carbon min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyExactus />
        <Portfolio />
        <AIDemo />
        <Capabilities />
        <Industries />
        <Process />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
