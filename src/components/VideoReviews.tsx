import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VIDEO_REVIEWS } from '../data';
import { Play, Volume2, VolumeX, X, Heart, Sparkles, Star } from 'lucide-react';

export default function VideoReviews() {
  const [activeVideo, setActiveVideo] = useState<typeof VIDEO_REVIEWS[0] | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <section id="video-reviews" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Критика и Мнения</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Видео отзывы <span className="gold-gradient-text">клиентов</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Наши довольные клиенты с удовольствием делятся своими искренними эмоциями прямо со своих обновленных квартир.
          </p>
        </div>

        {/* Video cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="video-reviews-grid">
          {VIDEO_REVIEWS.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveVideo(review)}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#0d0d0e]/90 border border-white/[0.04] cursor-pointer shadow-lg"
              id={`video-review-card-${review.id}`}
            >
              {/* Image thumbnail with scale on card hover */}
              <img
                src={review.videoThumb}
                alt={review.clientName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750 ease-out brightness-75"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 z-1" />

              {/* Heart/Rating badge and Duration block */}
              <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase bg-[#d0943a]/20 border border-[#d4af37]/30 text-[#d4af37] px-2.5 py-1 rounded-full px-3 flex items-center gap-1.5 backdrop-blur-md">
                  <Star className="w-3 h-3 fill-[#d4af37]" /> 5.0 РЕЙТИНГ
                </span>
                
                <span className="text-[10px] font-mono text-gray-300 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-md">
                  {review.duration}
                </span>
              </div>

              {/* Central Play Indicator button */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="w-16 h-16 rounded-full bg-[#d4af37]/90 text-black flex items-center justify-center shadow-lg shadow-[#d4af37]/30 group-hover:bg-[#d4af37] transition-all duration-300"
                >
                  <Play className="w-6 h-6 fill-black translate-x-0.5" />
                </motion.div>
              </div>

              {/* Client detailed overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-wider block mb-1">
                  {review.serviceType}
                </span>
                <h4 className="font-display text-lg font-bold text-white mb-2 leading-snug">
                  {review.clientName}
                </h4>
                <p className="text-[11px] text-gray-300 font-light leading-relaxed line-clamp-2">
                  {review.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Player overlay Lightbox */}
        <AnimatePresence>
          {activeVideo && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
              onClick={() => setActiveVideo(null)}
              id="video-player-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                id="close-video-modal-btn"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-xl w-full rounded-2xl bg-[#0d0d0e] border border-white/10 p-5 overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Simulated high-fidelity Video Playback screen container */}
                <div className="relative aspect-video rounded-xl bg-black overflow-hidden border border-white/[0.04]">
                  
                  {/* Backdrop loops */}
                  <img
                    src={activeVideo.videoThumb}
                    alt="Playback"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter blur-[4px] brightness-50"
                  />

                  {/* Playback graphic nodes */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10 bg-black/40">
                    <span className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white mb-3 animate-pulse">
                      <Play className="w-5 h-5 fill-white" />
                    </span>
                    <p className="text-sm font-semibold text-white mb-1">Смоделирована видеозапись</p>
                    <p className="text-xs text-gray-400 font-light max-w-xs">{activeVideo.summary}</p>
                  </div>

                  {/* Controller bottom bar */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono text-gray-400 bg-black/70 backdrop-blur-md py-1.5 px-3 rounded-lg z-20">
                    <div className="flex items-center space-x-3">
                      <span>0:00 / {activeVideo.duration}</span>
                    </div>

                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1 text-white hover:text-[#d4af37]"
                      id="video-mute-toggle"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#d4af37]">КЕЙС: {activeVideo.serviceType}</span>
                  <h3 className="font-display text-lg font-bold text-white mt-1 mb-2">Отзыв от {activeVideo.clientName}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">{activeVideo.summary}</p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
