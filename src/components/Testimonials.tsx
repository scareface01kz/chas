import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto scroll logic (every 6 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = REVIEWS[currentIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Письменное Доверие</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Что говорят <span className="gold-gradient-text">наши клиенты</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Мы гордимся безупречной репутацией в Астане. Каждый отзыв — это подтвержденная история превосходного сервиса.
          </p>
        </div>

        {/* Outer Testimonial Frame wrapper */}
        <div className="relative" id="reviews-carousel-frame">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="p-8 sm:p-12 rounded-3xl glass-panel border-[#d4af37]/15 shadow-2xl relative"
            >
              {/* Huge Quote Watermark */}
              <Quote className="absolute top-6 right-8 w-24 h-24 text-white/[0.03] stroke-[1.5] pointer-events-none" />

              <div className="flex flex-col md:flex-row items-center gap-8 md:items-start">
                
                {/* Client Avatar Graphic */}
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#d4af37]/30 shadow-lg shadow-black/60">
                    <img
                      src={activeReview.avatar}
                      alt={activeReview.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-2 -right-2 w-6 h-6 rounded-md gold-gradient-bg text-black flex items-center justify-center font-bold text-[10px] shadow-md border border-black">
                    ✓
                  </span>
                </div>

                {/* Details Content */}
                <div className="flex-1 text-center md:text-left">
                  
                  {/* Stars Rating Row */}
                  <div className="flex items-center justify-center md:justify-start gap-1 mb-4" id="review-stars-row">
                    {[...Array(activeReview.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 text-[#d4af37] fill-[#d4af37]" />
                    ))}
                  </div>

                  {/* Feedback description text */}
                  <blockquote className="text-gray-200 text-sm sm:text-base font-light leading-relaxed mb-6 italic">
                    «{activeReview.text}»
                  </blockquote>

                  {/* Metadata labels */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                    <div>
                      <h4 className="font-display font-bold text-white text-base">
                        {activeReview.name}
                      </h4>
                      <p className="text-xs text-gray-500 font-mono tracking-wide mt-0.5">
                        {activeReview.role}
                      </p>
                    </div>

                    <span className="text-xs text-gray-400 font-mono tracking-wide shrink-0">
                      {activeReview.date} (Астана)
                    </span>
                  </div>

                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.04] text-gray-400 hover:text-white transition-all cursor-pointer"
              id="slider-prev-btn"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5" id="reviews-pips-indicators">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-6 bg-[#d4af37]' : 'w-2 bg-white/20'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.04] text-gray-400 hover:text-white transition-all cursor-pointer"
              id="slider-next-btn"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
