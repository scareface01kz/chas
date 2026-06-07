import { motion } from 'motion/react';
import { Send, CheckCircle2, PhoneCall, ShieldCheck, Wrench, Sparkles } from 'lucide-react';

const TIMELINE_STEPS = [
  {
    step: '01',
    title: 'Мгновенное оформление',
    description: 'Оставьте заявку на сайте за 30 секунд или напишите в WhatsApp. Менеджер сразу ответит вам и подберет профильного инженера.',
    icon: PhoneCall,
    glowColor: 'rgba(212,175,55,0.15)'
  },
  {
    step: '02',
    title: 'Подготовка и закуп',
    description: 'Мастер созванивается с вами, согласовывает детали ремонта, объем расходников. При необходимости закупает премиум-материалы сам.',
    icon: Sparkles,
    glowColor: 'rgba(197,126,41,0.15)'
  },
  {
    step: '03',
    title: 'Выезд и чистый ремонт',
    description: 'Прибытие специалиста строго за 30 минут в бахилах со всем инструментом. Выполнение работ аккуратно, бесшумно и без грязи.',
    icon: Wrench,
    glowColor: 'rgba(112,55,26,0.15)'
  },
  {
    step: '04',
    title: 'Проверка и гарантия',
    description: 'Вы принимаете чистый и качественный результат, подписываете акт сдачи, оплачиваете картой/Kaspi и получаете гарантию до 12 мес.',
    icon: ShieldCheck,
    glowColor: 'rgba(110,131,0,0.15)'
  }
];

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-accent/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Инженерный Процесс</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Как мы <span className="gold-gradient-text">работаем</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Отлаженный до мелочей алгоритм взаимодействия. Мы ценим каждую секунду вашего драгоценного времени.
          </p>
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative max-w-4xl mx-auto">
          {/* Centered vertical line divider for desktop */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#d4af37]/30 via-[#d4af37]/10 to-transparent -translate-x-1/2 z-0 hidden md:block" />

          <div className="space-y-12 md:space-y-20 relative z-10">
            {TIMELINE_STEPS.map((step, idx) => {
              const IconComponent = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.step}
                  className={`flex flex-col md:flex-row items-stretch ${isEven ? '' : 'md:flex-row-reverse'}`}
                  id={`timeline-step-${step.step}`}
                >
                  
                  {/* Left/Right Container Content */}
                  <div className="w-full md:w-1/2 flex justify-start md:justify-end px-4 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6 }}
                      className="p-6 rounded-2xl glass-panel relative w-full border-[#d4af37]/10"
                      style={{ boxShadow: `0 10px 30px ${step.glowColor}` }}
                    >
                      <span className="absolute top-4 right-4 text-4xl sm:text-5xl font-black font-display text-white/[0.04]">
                        {step.step}
                      </span>

                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-transparent border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] mb-4">
                        <IconComponent className="w-5 h-5" />
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Central Node visual indicator */}
                  <div className="absolute left-[20px] md:left-1/2 top-10 md:-translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      whileInView={{ scale: [1, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="w-8 h-8 rounded-full bg-black border border-[#d4af37] flex items-center justify-center shadow-lg shadow-[#d4af37]/20"
                    >
                      <span className="w-2.5 h-2.5 rounded-full gold-gradient-bg" />
                    </motion.div>
                  </div>

                  {/* Spacer for structural balance */}
                  <div className="w-full md:w-1/2 hidden md:block" />

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
