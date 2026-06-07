import { motion } from 'motion/react';

const BRAND_NAMES = ['Bosch', 'Samsung', 'LG', 'Haier', 'Electrolux', 'AEG', 'Miele', 'Siemens', 'Beko'];

export default function Partners() {
  // Triple array to guarantee seamless looping
  const loopNames = [...BRAND_NAMES, ...BRAND_NAMES, ...BRAND_NAMES];

  return (
    <section id="partners" className="relative py-12 bg-black border-y border-white/[0.04] overflow-hidden z-10 select-none">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-6">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 font-semibold block">
            СЕРТИФИЦИРОВАНЫ ДЛЯ УСТАНОВКИ И ОБСЛУЖИВАНИЯ БРЕНДОВ
          </span>
        </div>

        <div className="flex overflow-hidden">
          <div className="animate-marquee-logos flex whitespace-nowrap items-center space-x-14 md:space-x-20">
            {loopNames.map((brand, i) => (
              <div
                key={i}
                className="text-gray-500 hover:text-[#d4af37] transition-colors duration-400 font-display text-xl sm:text-2xl font-black tracking-wider uppercase italic select-none"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
