import { Phone, MessageSquare, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contacts() {
  return (
    <section id="contacts" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Lights ambient background */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Обратная Связь</span>
          <h2 className="font-display text-4xl font-extrabold text-white mt-3 mb-6">
            Наши <span className="gold-gradient-text">контакты</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Мы всегда на связи. Свяжитесь любым удобным способом или посетите наш центральный офис в Астане.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contacts-block-workbench">
          
          {/* Contacts Data Panel (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Card Phone */}
              <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Прямой вызов:</span>
                  <a href="tel:+77714244251" className="text-lg font-bold font-display text-white hover:text-[#d4af37] transition-colors">
                    +7 771 424 42 51
                  </a>
                </div>
              </div>

              {/* Card WhatsApp */}
              <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                  <MessageSquare className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Чат WhatsApp:</span>
                  <a
                    href="https://wa.me/77714244251"
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-bold font-display text-green-400 hover:text-green-300 transition-colors"
                  >
                    +7 771 424 42 51
                  </a>
                </div>
              </div>

              {/* Card Schedule */}
              <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-[#c57e29]/10 flex items-center justify-center text-[#c57e29] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Время работы:</span>
                  <span className="text-sm font-semibold text-white">Разбудим мастера круглосуточно, 24/7 без выходных</span>
                </div>
              </div>

              {/* Card Location */}
              <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-[#8a461c]/10 flex items-center justify-center text-[#8a461c] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-500 block">Центральный офис в Астане:</span>
                  <span className="text-xs sm:text-sm font-light text-gray-300">г. Астана, ул. Динмухамеда Кунаева, д. 12/1</span>
                </div>
              </div>

            </div>

            {/* Micro email option details */}
            <div className="pt-4 border-t border-white/[0.04] text-xs font-mono text-gray-500 flex items-center justify-between">
              <span>Для корпоративных клиентов:</span>
              <a href="mailto:info@muzh-na-chas.kz" className="text-white hover:text-[#d4af37] flex items-center gap-1">
                info@muzh-na-chas.kz <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Elegant Simulated Map visual (7 columns) */}
          <div className="lg:col-span-7 flex justify-center w-full" id="contacts-map-graphic">
            <div className="relative w-full aspect-video lg:aspect-auto min-h-[360px] rounded-2xl bg-white/[0.02] border border-white/[0.05] p-6 overflow-hidden flex flex-col justify-between">
              
              {/* Visual simulated city grid graph coordinates */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:25px_25px] opacity-35" />

              {/* Center pointer visual pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-[#d4af37]/25 flex items-center justify-center border border-[#d4af37] animate-ping absolute" />
                <div className="w-10 h-10 rounded-xl bg-black border border-[#d4af37] flex items-center justify-center text-[#d4af37] relative z-10 shadow-lg shadow-black">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="mt-2 bg-black/95 border border-[#d4af37]/35 py-1 px-3 rounded-lg text-[9px] font-mono text-white tracking-wide uppercase shadow-lg">
                  Кунаева, 12/1 (Офис)
                </div>
              </div>

              {/* Extra pointer widgets simulating real-time master location */}
              <div className="absolute top-1/4 right-1/4 flex items-center space-x-2 bg-black/80 border border-white/5 py-1 px-2.5 rounded-lg text-[8px] font-mono text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Мастер №1 (Выехал в ЖК Highvill)</span>
              </div>

              <div className="absolute bottom-1/4 left-1/4 flex items-center space-x-2 bg-black/80 border border-white/5 py-1 px-2.5 rounded-lg text-[8px] font-mono text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Мастер №4 (Свободен у Хан Шатыр)</span>
              </div>

              {/* Header inside */}
              <div className="relative z-10">
                <span className="text-[10px] font-mono text-gray-400 bg-black/70 border border-white/5 px-2.5 py-1 rounded-md">
                  ОНЛАЙН РАДАР МАСТЕРОВ В АСТАНЕ
                </span>
              </div>

              {/* Button link overlay to open map */}
              <div className="relative z-10 flex justify-end">
                <a
                  href="https://yandex.com/maps"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-black/80 hover:bg-black/90 border border-white/10 text-white text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer"
                  id="open-yandex-maps-btn"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Открыть в Навигаторе
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
