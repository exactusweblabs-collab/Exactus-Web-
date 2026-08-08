'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Linkedin, Instagram, Globe, Dribbble } from 'lucide-react';
import { Reveal } from './Reveal';

import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const [time, setTime] = useState<string>('');
  const year = new Date().getFullYear();

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="h-auto lg:h-32 w-full grid grid-cols-1 md:grid-cols-12 items-center px-10 border-t border-white/5 bg-carbon py-10 lg:py-0">
      <div className="md:col-span-4 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-tighter text-deep-graphite mb-1 font-bold italic">{t.footer.trusted}</span>
          <div className="flex gap-4 items-center opacity-30 grayscale">
            <div className="h-4 w-12 bg-white/20" />
            <div className="h-4 w-16 bg-white/20" />
            <div className="h-4 w-10 bg-white/20" />
          </div>
        </div>
      </div>
      
      <div className="md:col-span-8 flex flex-col md:flex-row justify-end items-start md:items-center gap-8 md:gap-12 mt-8 md:mt-0">
        <div className="flex flex-col md:items-end">
          <span className="text-[10px] uppercase tracking-widest text-deep-graphite font-semibold mb-1">{t.footer.studioTime}</span>
          <span className="text-sm font-mono text-graphite uppercase min-h-[1.25rem]">
            {time}
          </span>
        </div>
        <div className="flex flex-col md:items-end">
          <span className="text-[10px] uppercase tracking-widest text-deep-graphite font-semibold mb-1">{t.footer.inquiries}</span>
          <span className="text-sm text-graphite">hello@exactusweblabs.com</span>
        </div>
        <div className="hidden lg:block text-6xl font-black text-emerald opacity-[0.05] select-none">E</div>
      </div>
    </footer>
  );
}
