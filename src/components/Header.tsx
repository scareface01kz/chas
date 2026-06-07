import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Wrench, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      id="main-header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-md border-b border-gold-accent/15 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-3 group" id="header-logo-link">
            <div className="w-10 h-10 rounded-lg gold-gradient-bg flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)] relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Wrench className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display font-black text-xl tracking-wider text-white flex items-center gap-1">
                МУЖ<span className="text-[#d4af37]">НА</span>ЧАС
              </span>
              <span className="block text-[9px] font-mono uppercase tracking-[0.25em] text-gray-400">
                Premium Astana Service
              </span>
            </div>
          </a>

          {/* Nav Items */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
            <a href="#services" className="hover:text-[#d4af37] transition-colors duration-200">Услуги</a>
            <a href="#calculator" className="hover:text-[#d4af37] transition-colors duration-200">Калькулятор</a>
            <a href="#advantages" className="hover:text-[#d4af37] transition-colors duration-200">Почему мы</a>
            <a href="#before-after" className="hover:text-[#d4af37] transition-colors duration-200">До/После</a>
            <a href="#portfolio" className="hover:text-[#d4af37] transition-colors duration-200">Портфолио</a>
            <a href="#testimonials" className="hover:text-[#d4af37] transition-colors duration-200">Отзывы</a>
            <a href="#faq" className="hover:text-[#d4af37] transition-colors duration-200">FAQ</a>
          </nav>

          {/* Quick Contacts */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/77714244251"
              target="_blank"
              rel="noreferrer"
              id="header-whatsapp-btn"
              className="px-4 py-2 rounded-full border border-green-500/30 bg-green-950/20 text-green-400 hover:bg-green-500 hover:text-white flex items-center gap-2 text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href="tel:+77714244251"
              id="header-phone-btn"
              className="px-5 py-2 rounded-full border border-[#d4af37]/30 bg-black text-[#d4af37] hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black flex items-center gap-2 text-xs font-semibold tracking-wide shadow-[0_0_15px_rgba(212,175,55,0.05)] transition-all duration-300 cursor-pointer"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              +7 771 424 42 51
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center space-x-3">
            <a
              href="tel:+77714244251"
              className="p-2 rounded-full border border-[#d4af37]/30 bg-black/50 text-[#d4af37]"
              id="header-mobile-phone-shortcut"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-white"
              id="header-hamburger-toggle"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`h-0.5 bg-white rounded-full transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`h-0.5 bg-white rounded-full transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`h-0.5 bg-white rounded-full transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0d0d0e]/95 border-b border-gold-accent/15 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                Услуги
              </a>
              <a
                href="#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                Калькулятор
              </a>
              <a
                href="#advantages"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                Почему мы
              </a>
              <a
                href="#before-after"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                До/После
              </a>
              <a
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                Портфолио
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                Отзывы
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-lg font-medium text-gray-300 hover:text-[#d4af37]"
              >
                FAQ
              </a>

              <div className="pt-4 grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/77714244251"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl border border-green-500/30 bg-green-950/20 text-green-400 font-semibold text-center text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href="tel:+77714244251"
                  className="py-3 px-4 rounded-xl border border-[#d4af37]/30 bg-[#d4af37] text-black font-semibold text-center text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Позвонить
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
