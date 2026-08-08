'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { Reveal } from './Reveal';

const SUGGESTIONS = [
  "Do you have any rooms available next weekend?",
  "What time does your restaurant open?",
  "Can you accommodate a gluten-free diet?",
  "How do I book an appointment?"
];

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "Good evening. I am the Exactus Concierge — an AI assistant built to serve your customers instantly, in any language. Ask me anything you would ask a hotel, restaurant, or clinic." 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: content }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I apologize, but I'm having trouble connecting to the concierge desk. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="intelligence" className="py-24 lg:py-32 bg-charcoal/40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Side Content */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-10 bg-emerald" />
                <span className="text-xs tracking-luxe uppercase text-graphite">Intelligence</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-medium mb-8">
                The future of <span className="text-emerald italic font-light">concierge.</span>
              </h2>
              <p className="text-lg text-graphite mb-8 leading-relaxed">
                Empower your business with AI that understands your brand voice and serves your clients instantly. Our custom-trained assistants reduce support burden while increasing conversion rates.
              </p>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-2 h-2 bg-emerald rounded-full animate-ping absolute inset-0" />
                  <div className="w-2 h-2 bg-emerald rounded-full relative" />
                </div>
                <span className="text-xs tracking-luxe uppercase text-emerald font-medium">Live AI demonstration</span>
              </div>
            </Reveal>
          </div>

          {/* Right Side Chat Interface */}
          <div className="lg:col-span-7">
            <Reveal delay={0.2} y={40}>
              <div className="glass border border-white/10 emerald-glow overflow-hidden">
                {/* Chat Header */}
                <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-emerald/10 border border-emerald/30 text-emerald">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-warm-white">Exactus Concierge</div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-emerald rounded-full" />
                        <span className="text-[10px] text-emerald uppercase tracking-wider font-semibold">Online</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-2 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-graphite">
                    AI v2.0
                  </div>
                </div>

                {/* Messages Area */}
                <div 
                  ref={scrollRef}
                  className="h-[400px] overflow-y-auto p-6 space-y-4 no-scrollbar"
                >
                  <AnimatePresence initial={false}>
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div 
                          className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
                            msg.role === 'user' 
                              ? 'bg-emerald text-carbon font-medium' 
                              : 'bg-white/5 text-warm-white border border-white/10'
                          }`}
                        >
                          {msg.content}
                        </div>
                      </motion.div>
                    ))}
                    {isLoading && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="bg-white/5 border border-white/10 px-4 py-3 flex gap-1 items-center">
                          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="w-1.5 h-1.5 bg-emerald rounded-full" />
                          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-emerald rounded-full" />
                          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-emerald rounded-full" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Suggestion Chips */}
                <div className="px-6 pb-2">
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSend(s)}
                        className="whitespace-nowrap px-3 py-1.5 bg-white/5 border border-white/10 text-[11px] text-graphite hover:text-emerald hover:border-emerald/40 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-6 pt-2">
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                    className="relative flex gap-2"
                  >
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask the concierge..."
                      className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-sm text-warm-white focus:outline-none focus:border-emerald/40 transition-colors"
                    />
                    <button 
                      type="submit"
                      disabled={isLoading || !input.trim()}
                      className="w-12 h-12 flex items-center justify-center bg-emerald text-carbon disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:bg-emerald-deep"
                    >
                      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </button>
                  </form>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
