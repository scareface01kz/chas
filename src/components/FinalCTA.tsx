import { Phone, MessageCircle, Clock, Zap, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function FinalCTA() {
  return (
    <section id="final-cta" className="relative py-28 bg-[#050505] overflow-hidden border-b border-white/[0.04]">
      {/* Absolute backlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.15),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-in">
        
        {/* Subtitle */}
        <div className="inline-flex items-center space-x-2 bg-[#C5A059]/10 border border-[#C5A059]/20 px-4.5 py-2 rounded-full mb-8">
          <Clock className="w-4 h-4 text-[#C5A059] animate-pulse" />
          <span className="text-[10px] sm:text-xs font-mono tracking-wider text-[#f7eecf] uppercase font-bold">
            Выезжаем через 5 минут!
          </span>
        </div>

        {/* Giant Header */}
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7.5xl font-black text-white tracking-tight leading-none mb-6">
          Нужен мастер <br />
          <span className="gold-gradient-text">прямо сейчас?</span>
        </h2>

        <p className="text-gray-400 font-light text-base sm:text-lg max-w-xl mx-auto mb-12">
          Оставьте заявку за 30 секунд, и один из наших сертифицированных специалистов свяжется с вами моментально.
        </p>

        {/* Big Action Dial-Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto" id="final-cta-quick-contacts">
          
          <a
            href="tel:+77714244251"
            className="w-full py-4.5 px-8 rounded-xl bg-gradient-to-r from-[#C5A059] to-[#8E6F3E] hover:shadow-[0_0_30px_rgba(197,160,89,0.30)] text-black font-semibold text-sm flex items-center justify-center gap-3 transition-all duration-300 relative group overflow-hidden cursor-pointer"
            id="final-call-phone-link"
          >
            <Phone className="w-5 h-5 animate-bounce" />
            Позвонить мастеру
          </a>

          <a
            href="https://wa.me/77714244251"
            target="_blank"
            rel="noreferrer"
            className="w-full py-4.5 px-8 rounded-xl bg-black/40 border border-green-500/30 hover:border-green-400 hover:bg-green-950/20 text-green-400 font-semibold text-sm flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer"
            id="final-call-whatsapp-link"
          >
            <MessageCircle className="w-5 h-5" />
            Написать в WhatsApp
          </a>

        </div>

        {/* Micro reassurance seals */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[10px] font-mono text-gray-500" id="final-cta-checklist">
          <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[#C5A059]" /> СВЯЗЬ ДО 5 МИНУТ</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#C5A059]" /> РАБОТАЕМ БЕЗ ВЫХОДНЫХ</span>
          <span className="flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5 text-[#C5A059]" /> ОПЛАТА ПОСЛЕ ПРИЕМКИ</span>
        </div>

      </div>
    </section>
  );
}
