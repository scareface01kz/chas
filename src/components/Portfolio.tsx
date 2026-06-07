import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem } from '../types';
import { X, Eye, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['all', 'Сантехника', 'Электрика', 'Мебель', 'Умный Дом', 'Декор'];

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    return selectedCategory === 'all' || item.category === selectedCategory;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section id="portfolio" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Галерея Выполненных Работ</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Портфолио <span className="gold-gradient-text">наших мастеров</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Убедитесь в исключительном качестве исполнения. Только реальные объекты и аккуратный монтаж прямо из жилых комплексов столицы.
          </p>
        </div>

        {/* Filter Tab list */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                selectedCategory === cat
                  ? 'gold-gradient-bg text-black shadow-lg shadow-gold-accent/15'
                  : 'bg-white/[0.02] text-gray-400 border border-white/[0.04] hover:text-white hover:bg-white/[0.05]'
              }`}
              id={`portfolio-filter-pill-${cat}`}
            >
              {cat === 'all' ? 'Все объекты' : cat}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive flex Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="portfolio-masonry-view">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative rounded-xl aspect-square overflow-hidden bg-white/[0.01] border border-white/[0.04] cursor-pointer"
                onClick={() => setLightboxIndex(index)}
                id={`portfolio-item-card-${item.id}`}
              >
                {/* Visual Image with Scale Transition */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out fill-current"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Info Text slide up details */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/20 px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  
                  <h4 className="font-display text-base font-bold text-white mt-3 leading-tight">
                    {item.title}
                  </h4>
                  
                  <span className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" /> Астана, ЖК-Сектор
                  </span>
                </div>

                {/* Action hovering eye indicator */}
                <div className="absolute inset-x-0 top-0 p-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-8 h-8 rounded-full bg-[#d4af37]/85 text-black flex items-center justify-center">
                    <Eye className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
              onClick={() => setLightboxIndex(null)}
              id="portfolio-lightbox-modal"
            >
              {/* Close trigger */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                id="close-portfolio-lightbox-btn"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Slider logic overlay button prev */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer hidden sm:flex"
                id="prev-portfolio-lightbox-btn"
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/10"
                />

                <div className="text-center mt-6 max-w-xl">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] text-center">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-2">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  <p className="text-xs text-gray-500 font-light mt-1">
                    Объект сдан в эксплуатацию с предоставлением полной письменной гарантии на выполненные инженерные узлы.
                  </p>
                </div>
              </motion.div>

              {/* Slider logic overlay button next */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer hidden sm:flex"
                id="next-portfolio-lightbox-btn"
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
