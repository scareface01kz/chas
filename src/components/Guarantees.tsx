import { motion } from 'motion/react';
import { ShieldCheck, Coins, FileText, Award } from 'lucide-react';

export default function Guarantees() {
  const guaranteeItems = [
    {
      title: 'Гарантия до 12 месяцев',
      description: 'Мы фиксируем обязательства на бумаге. Выписывается официальный гарантийный талон с полной юридической силой.',
      icon: ShieldCheck
    },
    {
      title: 'Возврат денег (Cashback)',
      description: 'Если вас не удовлетворит качество оказанной услуги, и мы не сможем решить задачу, мы вернем 100% стоимости работ по договору.',
      icon: Coins
    },
    {
      title: 'Финансовое страхование',
      description: 'Наша профессиональная деятельность застрахована. Любое поврежденное имущество компенсируется моментально за наш счет.',
      icon: FileText
    }
  ];

  return (
    <section id="guarantees" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Absolute backlighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#d4af37]/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Full-bleed high-end Banner card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0d0d0e] via-[#0c0c0d] to-black border border-[#d4af37]/25 p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle gold watermarks */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-b from-[#d4af37]/5 to-transparent rounded-full filter blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col (7 Columns on large) */}
            <div className="lg:col-span-7" id="guarantees-visual-pitch">
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37] block mb-4">Наши Железные Обязательства</span>
              <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight mb-6">
                Предоставляем <span className="gold-gradient-text">100% гарантию</span> на результат
              </h2>
              <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed mb-8">
                Мы уверены в экспертности наших мастеров на все сто процентов. Каждый визит сопровождается заполнением юридических документов. Ваш ремонт защищен на государственном уровне.
              </p>

              {/* Sub features list */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {guaranteeItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15, duration: 0.5 }}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] mb-3">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h4 className="font-display text-sm font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-relaxed">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Col: Huge Visual representation badge (5 Columns on large) */}
            <div className="lg:col-span-5 flex justify-center w-full" id="guarantees-visual-badge">
              <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04] w-full max-w-sm flex flex-col items-center text-center shadow-inner overflow-hidden">
                {/* Background rotating gold halo light */}
                <div className="absolute -top-12 w-32 h-32 bg-gold-accent/15 rounded-full filter blur-2xl animate-pulse" />

                <div className="w-20 h-20 rounded-full bg-gradient-to-t from-gray-950 to-gray-900 border-2 border-[#d4af37] flex items-center justify-center mb-6 shadow-lg shadow-[#d4af37]/10">
                  <Award className="w-10 h-10 text-[#d4af37]" />
                </div>

                <span className="font-display text-xs font-mono text-[#d4af37] tracking-[0.25em] block uppercase mb-1">
                  Абсолютное Доверие
                </span>
                <span className="font-display text-3xl font-extrabold text-white mb-2">
                  12 МЕСЯЦЕВ
                </span>
                <p className="text-[11px] text-gray-400 font-light leading-relaxed mb-6">
                  Мировая практика безопасного сервиса в Астане. Гарантийный ремонт в течение 3 часов в случае вопросов.
                </p>

                {/* Micro checklist stamps */}
                <div className="w-full space-y-2 pt-4 border-t border-white/[0.04] text-[10px] font-mono text-gray-500 text-left flex flex-col items-center">
                  <span className="flex items-center gap-1">✓ ЮРИДИЧЕСКИЙ ДОГОВОР</span>
                  <span className="flex items-center gap-1">✓ РАБОТА ПО ЧЕКУ</span>
                  <span className="flex items-center gap-1">✓ ОТВЕТСТВЕННОСТЬ ЗАСТРАХОВАНА</span>
                </div>
              </div>
            </div>

          </div>
        </div>
        
      </div>
    </section>
  );
}
