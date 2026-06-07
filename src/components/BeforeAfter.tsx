import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BEFORE_AFTER_ITEMS } from '../data';
import { Sliders, HelpCircle, Eye } from 'lucide-react';

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeItem = BEFORE_AFTER_ITEMS[activeIndex];

  // Drag mathematics
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const stopDragging = () => setIsDragging(false);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchend', stopDragging);
    return () => {
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchend', stopDragging);
    };
  }, []);

  return (
    <section id="before-after" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background flare glow */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#d4af37]/3 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Интерактивное Портфолио</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Оцените качество <span className="gold-gradient-text">До и После</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Почувствуйте разницу между дилетантским подходом и профессиональным инженерным исполнением.
          </p>
        </div>

        {/* Project Selector tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => { setActiveIndex(idx); setSliderPosition(50); }}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeIndex === idx
                  ? 'bg-white/[0.06] border border-[#d4af37]/40 text-[#d4af37]'
                  : 'bg-white/[0.01] border border-white/[0.05] text-gray-400 hover:text-white hover:bg-white/[0.03]'
              }`}
              id={`ba-tab-toggle-${idx}`}
            >
              Пример {idx + 1}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="ba-interactive-canvas">
          
          {/* Left panel Info (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <span className="text-[11px] font-mono tracking-wider text-gray-500 uppercase font-semibold">Активный кейс:</span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-2 mb-4">
              {activeItem.title}
            </h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed mb-6">
              {activeItem.description}
            </p>

            <div className="space-y-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              <span className="text-xs font-mono uppercase text-[#d4af37] tracking-wider font-semibold block">Как пользоваться:</span>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                Наведите мышь или коснитесь пальцем центрального бегунка на картинке, зажмите левую кнопку мыши и двигайте влево/вправо, чтобы увидеть процесс преображения.
              </p>
            </div>
          </div>

          {/* Right panel Interactive Slider (8 Cols) */}
          <div className="lg:col-span-8 flex justify-center w-full">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative aspect-video w-full max-w-[680px] rounded-2xl overflow-hidden shadow-2xl border border-white/[0.05] cursor-ew-resize select-none"
              id="ba-slider-container"
            >
              {/* After image acts as background */}
              <img
                src={activeItem.afterImg}
                alt="After"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute right-4 bottom-4 z-20 bg-emerald-600/90 backdrop-blur-md text-white text-[10px] uppercase font-mono px-2.5 py-1 rounded-md font-semibold tracking-widest flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> ПОСЛЕ
              </div>

              {/* Before image is clipped horizontally */}
              <div
                className="absolute inset-0 w-full h-full"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={activeItem.beforeImg}
                  alt="Before"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute left-4 bottom-4 z-20 bg-red-800/90 backdrop-blur-md text-white text-[10px] uppercase font-mono px-2.5 py-1 rounded-md font-semibold tracking-widest flex items-center gap-1">
                  ДО РЕМОНТА
                </div>
              </div>

              {/* Grab handle bar divider */}
              <div
                onMouseDown={() => { setIsDragging(true); }}
                onTouchStart={() => { setIsDragging(true); }}
                className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[#d4af37] via-amber-500 to-[#d4af37] z-35"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Visual handle central orb */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black border border-[#d4af37] flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing text-[#d4af37] font-bold text-xs select-none">
                  ↔
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
