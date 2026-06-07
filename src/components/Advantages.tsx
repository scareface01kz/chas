import { motion } from 'motion/react';
import { ADVANTAGES } from '../data';
import { Award, Clock, Wrench, ShieldCheck, Coins, Sparkles } from 'lucide-react';

const IconMap: Record<string, any> = {
  Award,
  Clock,
  Wrench,
  ShieldCheck,
  Coins,
  Sparkles
};

export default function Advantages() {
  return (
    <section id="advantages" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background radial gold glow lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Наши Преимущества</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Почему нам <span className="gold-gradient-text">доверяют уют</span> в Астане
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Мы превзошли стандарты обычного бытового ремонта, внедрив инженерную пунктуальность и безупречный сервис.
          </p>
        </div>

        {/* 6 Elegant Glassmorphic cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="advantages-grid">
          {ADVANTAGES.map((adv, index) => {
            const IconComponent = IconMap[adv.iconName] || Award;
            
            return (
              <motion.div
                key={adv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-6 sm:p-8 rounded-2xl glass-panel glass-panel-hover transition-all duration-500 relative flex flex-col justify-between"
                id={`advantage-card-${adv.id}`}
              >
                {/* Background gold flare hover effect */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/2 rounded-full filter blur-xl group-hover:bg-[#d4af37]/10 transition-colors duration-500 pointer-events-none" />

                <div>
                  {/* Icon with micro animation loop on hover */}
                  <div className="w-12 h-12 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37] mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300">
                    <IconComponent className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mb-3">
                    {adv.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {adv.description}
                  </p>
                </div>

                {/* Subtle bottom design stroke */}
                <div className="w-0 group-hover:w-16 h-[1.5px] bg-[#d4af37] mt-6 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
