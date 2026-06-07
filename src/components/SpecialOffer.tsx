import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Ticket, Clock, Percent, Gift, Send } from 'lucide-react';

interface SpecialOfferProps {
  onOpenBooking: (prefillMessage?: string) => void;
}

export default function SpecialOffer({ onOpenBooking }: SpecialOfferProps) {
  // 6 hours rolling repeating countdown timer for urgency
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 47, seconds: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let h = prev.hours;
        let m = prev.minutes;
        let s = prev.seconds - 1;

        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          // Reset to 6 hours looping
          h = 5;
          m = 59;
          s = 59;
        }

        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => num.toString().padStart(2, '0');

  return (
    <section id="special-offer" className="relative py-24 bg-[#050505] border-b border-white/[0.04]">
      {/* Background radial gold glow highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main luxury banner card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0d0d0e] via-black to-[#0d0d0e] border-2 border-[#C5A059]/35 p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
          {/* Background decorative elements */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col (8 columns) */}
            <div className="lg:col-span-8 text-center lg:text-left" id="promo-banner-content">
              {/* Promo badge */}
              <div className="inline-flex items-center space-x-2 bg-[#C5A059]/10 border border-[#C5A059]/20 px-4 py-1.5 rounded-full mb-6">
                <Percent className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="text-[10px] sm:text-xs font-mono tracking-wider text-[#f7eecf] uppercase font-bold">Эксклюзивное предложение</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight mb-4">
                Скидка <span className="gold-gradient-text">20% на первый заказ</span> новым клиентам Астаны!
              </h2>
              
              <p className="text-gray-400 font-light text-sm sm:text-lg mb-8 max-w-xl">
                Купили квартиру в новостройке или заехали в новый офис? Закажите любой спектр мелкого ремонта сегодня и получите максимальный дисконт на все работы.
              </p>

              {/* Countdown Ticker boxes */}
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-8" id="promo-countdown-layout">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center font-display text-2xl font-black text-[#C5A059]">
                    {formatNum(timeLeft.hours)}
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-1.5">часов</span>
                </div>
                
                <span className="text-xl text-[#C5A059] font-bold mt-[-24px]">:</span>

                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center font-display text-2xl font-black text-white">
                    {formatNum(timeLeft.minutes)}
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-1.5">минут</span>
                </div>

                <span className="text-xl text-[#C5A059] font-bold mt-[-24px]">:</span>

                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/25 flex items-center justify-center font-display text-2xl font-black text-[#C5A059] animate-pulse">
                    {formatNum(timeLeft.seconds)}
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-1.5">секунд</span>
                </div>
              </div>
            </div>

            {/* Right Col Promo action button (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
              <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.03] w-full max-w-xs relative overflow-hidden flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                  <Gift className="w-6 h-6" />
                </div>

                <h4 className="font-display font-bold text-white text-base">Ваш промокод:</h4>
                <div className="my-3 px-6 py-2 rounded-lg bg-white/[0.04] border border-dashed border-[#C5A059] font-mono text-[#C5A059] tracking-wider text-base font-bold">
                  ASTANA-HERO20
                </div>
                <p className="text-[10px] text-gray-500 mb-6 leading-relaxed font-light">
                  *Сообщите промокод или покажите снимок экрана мастеру перед началом составления сметы.
                </p>

                <button
                  onClick={() => onOpenBooking('Активация спецпредложения - Промокод: ASTANA-HERO20 (-20% скидка новым новоселам)')}
                  className="w-full py-3.5 rounded-xl gold-gradient-bg text-black font-semibold text-center text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(197,160,89,0.4)] cursor-pointer"
                  id="claim-promo-discount-btn"
                >
                  <Send className="w-4 h-4 fill-black" stroke="none" /> Получить скидку
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
