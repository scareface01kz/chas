import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_ITEMS } from '../data';
import { BlogItem } from '../types';
import { Calendar, Clock, BookOpen, X, ArrowRight } from 'lucide-react';

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState<BlogItem | null>(null);

  return (
    <section id="blog" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">База Полезных Знаний</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Полезные советы <span className="gold-gradient-text">по дому</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Узнайте тонкости грамотного ухода за сантехническими и электрическими приборами в жестких климатических условиях столицы.
          </p>
        </div>

        {/* 3 Blog Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="blog-grid-view">
          {BLOG_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              onClick={() => setActiveArticle(item)}
              className="group rounded-2xl bg-[#0d0d0e]/95 border border-white/[0.04] overflow-hidden flex flex-col justify-between shadow-lg cursor-pointer transition-all duration-300 min-h-[440px]"
              id={`blog-card-${item.id}`}
            >
              {/* Image header with hover zoom */}
              <div className="relative h-48 overflow-hidden border-b border-white/[0.04]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 fill-current"
                />
                
                {/* Category label */}
                <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md">
                  {item.category}
                </span>
              </div>

              {/* Main text content wrapper */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta markers (date & readtime) */}
                  <div className="flex items-center space-x-4 text-[10px] font-mono text-gray-500 mb-3 uppercase tracking-wider">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {item.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {item.readTime}</span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors duration-200 leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-400 font-light leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                {/* Footer read icon */}
                <div className="pt-4 mt-4 border-t border-white/[0.04] flex items-center justify-between font-mono text-xs text-gray-500 group-hover:text-[#d4af37] transition-colors">
                  <span className="uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> ЧИТАТЬ СТАТЬЮ
                  </span>
                  <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>

            </motion.article>
          ))}
        </div>

        {/* Full-screen Reader Dialog */}
        <AnimatePresence>
          {activeArticle && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
              onClick={() => setActiveArticle(null)}
              id="blog-reader-modal"
            >
              {/* Closures */}
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                id="close-reader-btn"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-2xl w-full rounded-2xl bg-[#0d0d0e] border border-white/10 p-6 sm:p-8 overflow-hidden max-h-[85vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Banner inside */}
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 object-cover rounded-xl mb-6 shadow-md border border-white/[0.05]"
                />

                <div className="flex items-center space-x-4 text-[10px] font-mono text-[#d4af37] mb-3 uppercase tracking-wider">
                  <span className="bg-[#d4af37]/10 border border-[#d4af37]/20 px-2.5 py-1 rounded-md">{activeArticle.category}</span>
                  <span>{activeArticle.date}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6">
                  {activeArticle.title}
                </h3>

                {/* Article Detailed paragraphs mapped out */}
                <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                  {activeArticle.content.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Close footer help */}
                <div className="pt-8 mt-8 border-t border-white/[0.04] text-center">
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="px-6 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                    id="reader-back-btn"
                  >
                    Вернуться к блогу
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
