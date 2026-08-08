'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { Reveal } from './Reveal';

const STEPS = [
  { id: 'name', question: "What should we call you?", type: 'text', placeholder: "Your Name", hasCompany: true },
  { id: 'industry', question: "What industry are you in?", type: 'chips', options: ['Hotels', 'Restaurants', 'Medical', 'Legal', 'Tourism', 'Real Estate', 'Retail', 'Other'] },
  { id: 'budget', question: "What budget are you working with?", type: 'chips', options: ['€2,900 - €5,000', '€5,000 - €10,000', '€10,000 - €25,000', '€25,000+', 'Not sure yet'] },
  { id: 'message', question: "Tell us about your project.", type: 'textarea', placeholder: "Describe your vision..." },
  { id: 'email', question: "Where can we reach you?", type: 'email', placeholder: "your@email.com" },
];

import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<any>({
    name: '',
    company: '',
    industry: '',
    budget: '',
    message: '',
    email: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const progress = ((step + 1) / STEPS.length) * 100;

  // Background wash logic: 0% step = carbon (hsl 240 4% 4%), 100% step = porcelain (hsl 240 4% 94%)
  const lightness = useMemo(() => 4 + (step / (STEPS.length - 1)) * 90, [step]);
  const isLight = lightness > 55;
  const bgColor = isLight ? '#F2F2F2' : '#0A0A0A';
  const textColor = isLight ? '#0A0A0A' : '#F2F2F2';
  const mutedTextColor = isLight ? 'rgba(10, 10, 10, 0.4)' : '#919191';

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError('');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Submission failed');
      
      const result = await response.json();
      // Store locally for instant access in dashboard
      if (typeof window !== 'undefined') {
        const local = JSON.parse(localStorage.getItem('studio_inquiries') || '[]');
        localStorage.setItem('studio_inquiries', JSON.stringify([result.data || formData, ...local]));
      }

      setIsSuccess(true);
    } catch (err) {
      setError('Something went wrong — Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentStepData = STEPS[step];
  const canContinue = formData[currentStepData.id]?.trim() !== '' || (step === 1 || step === 2); // Chips have default selection or handle separately

  return (
    <section 
      id="contact" 
      className="relative min-h-[800px] py-24 lg:py-32 flex items-center overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: bgColor }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full relative z-10">
        <div className="mb-12 flex items-center justify-between transition-colors duration-500" style={{ color: mutedTextColor }}>
          <div className="flex flex-col gap-2">
            <span className="text-xs tracking-[0.4em] uppercase font-bold">{t.contact.step} {step + 1}/05</span>
            <div className={`h-px w-48 relative ${isLight ? 'bg-black/10' : 'bg-white/10'}`}>
              <motion.div 
                animate={{ width: `${progress}%` }}
                className="absolute inset-y-0 left-0 bg-emerald"
              />
            </div>
          </div>
          <div className="hidden sm:flex flex-col items-end gap-1 text-[10px] tracking-[0.32em] uppercase">
            <span>{progress.toFixed(0)}% {t.contact.complete}</span>
            <span className="opacity-40">{t.contact.timeline}</span>
          </div>
        </div>

        <div className="min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-4xl"
              >
                <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-display font-medium mb-12 leading-tight transition-colors duration-500 ${isLight ? 'text-charcoal' : 'text-warm-white'}`}>
                  {currentStepData.question}
                </h2>

                {currentStepData.type === 'text' || currentStepData.type === 'email' ? (
                  <div className="space-y-8">
                    <div className="relative">
                      <input
                        type={currentStepData.type}
                        autoFocus
                        value={formData[currentStepData.id]}
                        onChange={(e) => setFormData({ ...formData, [currentStepData.id]: e.target.value })}
                        placeholder={currentStepData.placeholder}
                        onKeyDown={(e) => e.key === 'Enter' && canContinue && handleNext()}
                        className={`w-full bg-transparent border-b-2 py-4 text-2xl lg:text-4xl focus:outline-none transition-colors duration-500 ${
                          isLight ? 'border-charcoal/20 text-charcoal focus:border-emerald' : 'border-white/10 text-warm-white focus:border-emerald'
                        }`}
                      />
                    </div>
                    {currentStepData.hasCompany && (
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company (optional)"
                        className={`w-full bg-transparent border-b py-2 text-lg focus:outline-none transition-colors duration-500 ${
                          isLight ? 'border-charcoal/10 text-charcoal/60 focus:border-emerald/40' : 'border-white/5 text-graphite focus:border-emerald/40'
                        }`}
                      />
                    )}
                  </div>
                ) : currentStepData.type === 'chips' ? (
                  <div className="flex flex-wrap gap-3">
                    {currentStepData.options?.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setFormData({ ...formData, [currentStepData.id]: opt });
                          setTimeout(handleNext, 400);
                        }}
                        className={`px-6 py-3 border text-sm font-medium transition-all duration-300 ${
                          formData[currentStepData.id] === opt 
                            ? 'bg-emerald border-emerald text-carbon' 
                            : isLight 
                              ? 'border-charcoal/10 text-charcoal hover:border-charcoal/40' 
                              : 'border-white/10 text-warm-white hover:border-emerald'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <textarea
                    autoFocus
                    value={formData[currentStepData.id]}
                    onChange={(e) => setFormData({ ...formData, [currentStepData.id]: e.target.value })}
                    placeholder={currentStepData.placeholder}
                    rows={4}
                    className={`w-full bg-transparent border-b-2 py-4 text-xl lg:text-2xl focus:outline-none resize-none transition-colors duration-500 ${
                      isLight ? 'border-charcoal/20 text-charcoal focus:border-emerald' : 'border-white/10 text-warm-white focus:border-emerald'
                    }`}
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-8">
                  <CheckCircle2 className="w-20 h-20 text-emerald" />
                </div>
                <h2 className={`text-4xl lg:text-6xl font-display font-medium mb-6 transition-colors duration-500 ${isLight ? 'text-charcoal' : 'text-warm-white'}`}>
                  Thank you, {formData.name.split(' ')[0]}.
                </h2>
                <p className={`text-lg max-w-xl mx-auto leading-relaxed transition-colors duration-500 ${isLight ? 'text-charcoal/70' : 'text-graphite'}`}>
                  Your inquiry has been received. You can now manage this request directly in your Studio Intelligence dashboard.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!isSuccess && (
          <div className="mt-16 flex flex-col sm:flex-row items-center gap-8">
            <div className="flex gap-4 w-full sm:w-auto">
              <button
                disabled={step === 0}
                onClick={handleBack}
                className={`flex-1 sm:flex-none w-14 h-14 flex items-center justify-center border transition-all duration-300 disabled:opacity-0 ${
                  isLight ? 'border-charcoal/10 text-charcoal hover:bg-charcoal hover:text-white' : 'border-white/10 text-warm-white hover:bg-white hover:text-carbon'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                disabled={!canContinue || isSubmitting}
                onClick={handleNext}
                className="flex-1 sm:w-48 h-14 bg-emerald text-carbon flex items-center justify-center gap-2 text-sm font-bold tracking-luxe uppercase hover:bg-emerald-deep transition-all disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : step === STEPS.length - 1 ? 'Send Request' : 'Continue'}
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
            
            <AnimatePresence>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-red-500 font-medium"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className={`mt-24 pt-12 border-t flex flex-wrap gap-y-8 justify-between text-xs tracking-luxe uppercase transition-colors duration-500 ${
          isLight ? 'border-charcoal/10 text-charcoal/40' : 'border-white/5 text-graphite/40'
        }`}>
          <div className="flex flex-col gap-2">
            <span className="font-bold">Email</span>
            <span className={isLight ? 'text-charcoal' : 'text-warm-white'}>hello@exactusweblabs.com</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-bold">Studio</span>
            <span className={isLight ? 'text-charcoal' : 'text-warm-white'}>Remote · Worldwide</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-bold">Response</span>
            <span className={isLight ? 'text-charcoal' : 'text-warm-white'}>Within 1 business day</span>
          </div>
        </div>
      </div>
    </section>
  );
}
