import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function AccordionFAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background ambient lighting */}
      <div className="absolute top-[30%] left-1/4 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Часто задаваемые вопросы</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Популярные <span className="gold-gradient-text">вопросы клиентов</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Собрали исчерпывающие ответы на все организационные, финансовые и сервисные вопросы о сотрудничестве.
          </p>
        </div>

        {/* Accordions List container */}
        <div className="space-y-4" id="faq-accordions-group">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white/[0.03] border-[#d4af37]/30 shadow-lg'
                    : 'bg-white/[0.01] border-white/[0.05] hover:border-white/10'
                }`}
                id={`faq-item-card-${item.id}`}
              >
                {/* Header Toggle Clickable trigger */}
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none transition-colors duration-200 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-4 pr-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-[#d4af37] text-black' : 'bg-white/5 text-gray-400'}`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <span className={`p-1.5 rounded-lg bg-white/5 text-gray-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-[#d4af37]' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Sliding collapsible content block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-drawer-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-400 font-light leading-relaxed pl-18">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
