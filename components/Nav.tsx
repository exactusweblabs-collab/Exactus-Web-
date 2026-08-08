'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, Languages, Mail, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const { user, login, logout } = useAuth();

  const NAV_LINKS = [
    { name: t.nav.services, href: '#services' },
    { name: t.nav.work, href: '#work' },
    { name: t.nav.intelligence, href: '#intelligence' },
    { name: t.nav.process, href: '#process' },
    { name: t.nav.book, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 inset-x-0 z-50 h-20 transition-all duration-300 ${
        isScrolled ? 'glass border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] h-full mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="#top" className="group flex items-baseline gap-3">
          <span className="font-display text-xl font-bold tracking-tight text-warm-white uppercase">EXACTUS</span>
          <span className="text-[10px] tracking-[0.32em] uppercase text-graphite font-medium hidden lg:block">Web Labs</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.slice(0, 4).map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="group relative text-sm text-graphite hover:text-emerald transition-colors py-2"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex items-center border border-white/10 rounded-full overflow-hidden">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 text-[10px] uppercase font-bold transition-colors ${language === 'en' ? 'bg-emerald text-carbon' : 'text-graphite hover:text-warm-white'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('de')}
              className={`px-3 py-1 text-[10px] uppercase font-bold transition-colors ${language === 'de' ? 'bg-emerald text-carbon' : 'text-graphite hover:text-warm-white'}`}
            >
              DE
            </button>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] text-graphite uppercase font-bold tracking-widest leading-none">Admin Mode</span>
                  <span className="text-[10px] text-warm-white/60 truncate max-w-[100px]">{user.email}</span>
                </div>
                <button 
                  onClick={() => logout()}
                  className="p-2 border border-white/10 hover:border-red-500/50 hover:text-red-500 transition-all"
                  title="Disconnect"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <Link 
            href="#contact"
            className="hidden sm:inline-flex items-center border border-white/15 px-6 py-2 text-xs uppercase tracking-widest hover:bg-emerald hover:text-carbon hover:border-emerald transition-all duration-300"
          >
            {t.nav.book}
          </Link>
          
          <button 
            className="lg:hidden text-warm-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] glass flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <Languages className="w-5 h-5 text-emerald" />
                <div className="flex items-center border border-white/10 rounded-full overflow-hidden">
                  <button 
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 text-[10px] uppercase font-bold ${language === 'en' ? 'bg-emerald text-carbon' : 'text-graphite'}`}
                  >
                    EN
                  </button>
                  <button 
                    onClick={() => setLanguage('de')}
                    className={`px-3 py-1 text-[10px] uppercase font-bold ${language === 'de' ? 'bg-emerald text-carbon' : 'text-graphite'}`}
                  >
                    DE
                  </button>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-warm-white" />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl sm:text-6xl font-display font-medium text-warm-white hover:text-emerald transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
