import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { Wrench, Zap, Calendar, HeartHandshake, ShieldCheck, X, Search, CheckCircle2, MessageCircle, Phone } from 'lucide-react';

interface ServicesProps {
  onOpenBooking: (serviceName?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeServiceDetails, setActiveServiceDetails] = useState<Service | null>(null);

  const categories = [
    { key: 'all', label: 'Все услуги' },
    { key: 'plumbing', label: 'Сантехника' },
    { key: 'electrical', label: 'Электрика' },
    { key: 'furniture', label: 'Сборка мебели' },
    { key: 'repair', label: 'Мелкий ремонт' },
    { key: 'other', label: 'Техника и Другое' }
  ];

  // Filtering logic
  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="relative py-24 bg-[#030303]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-gold-accent/5 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-amber-600/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37] mb-3"
          >
            Наш Спектр Работ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-6"
          >
            Премиальные услуги <span className="gold-gradient-text">любой сложности</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 font-light text-base sm:text-lg"
          >
            От деликатной установки смесителей до комплексных инженерных настроек. Один мастер решит все проблемы.
          </motion.p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          {/* Category tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat.key
                    ? 'gold-gradient-bg text-black shadow-lg shadow-gold-accent/15'
                    : 'bg-white/[0.03] text-gray-400 border border-white/[0.05] hover:text-white hover:bg-white/[0.06]'
                }`}
                id={`cat-filter-${cat.key}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Поиск по услугам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white/[0.02] border border-white/[0.08] focus:border-[#d4af37]/30 rounded-full text-sm placeholder-gray-500 text-white outline-none transition-all duration-300"
              id="service-search-input"
            />
          </div>
        </div>

        {/* 12 Giant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                onSelectDetails={setActiveServiceDetails}
                onQuickOrder={(name) => onOpenBooking(name)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty response helper */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16" id="no-services-found">
            <p className="text-gray-400 mb-4">Ничего не найдено по вашему запросу.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="text-[#d4af37] underline text-sm font-semibold"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {/* Lightbox / Details Modal */}
      <AnimatePresence>
        {activeServiceDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" id="service-lightbox-modal">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative max-w-xl w-full rounded-2xl bg-[#0d0d0e] border border-[#d4af37]/25 p-6 sm:p-8 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Abs Gold Light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-accent/10 rounded-full filter blur-2xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setActiveServiceDetails(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                id="close-lightbox-btn"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={activeServiceDetails.image}
                alt={activeServiceDetails.title}
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover rounded-xl mb-6 shadow-lg border border-white/[0.05]"
              />

              <h3 className="font-display text-2xl font-bold text-white mb-3">
                {activeServiceDetails.title}
              </h3>

              <div className="flex items-center space-x-3 mb-6">
                <span className="text-xs uppercase font-mono tracking-wider text-gray-400">Стоимость от:</span>
                <span className="text-[#d4af37] font-display text-2xl font-bold">
                  {activeServiceDetails.basePrice.toLocaleString()} ₸
                </span>
              </div>

              <p className="text-gray-300 font-light text-sm leading-relaxed mb-6">
                {activeServiceDetails.description}
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3.5 mb-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">Что входит в стоимость:</h4>
                {activeServiceDetails.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300 font-light">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    onOpenBooking(activeServiceDetails.title);
                    setActiveServiceDetails(null);
                  }}
                  className="py-3 px-4 rounded-xl gold-gradient-bg text-black font-semibold text-center text-xs hover:shadow-lg transition-all duration-300 cursor-pointer"
                  id="modal-direct-buy-btn"
                >
                  Оформить выезд
                </button>
                <a
                  href={`https://wa.me/77714244251?text=Здравствуйте,%20хочу%20заказать%20услугу:%20${encodeURIComponent(activeServiceDetails.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl border border-green-500/30 bg-green-950/20 text-green-400 font-semibold text-center text-xs flex items-center justify-center gap-2 cursor-pointer"
                  id="modal-whatsapp-details-link"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Sub-Component: 3D interactive tilt Card
interface ServiceCardProps {
  service: Service;
  index: number;
  onSelectDetails: (service: Service) => void;
  onQuickOrder: (name: string) => void;
}

function ServiceCard({ service, index, onSelectDetails, onQuickOrder }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Custom tilt values
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate within client
    const y = e.clientY - rect.top;  // y coordinate within client

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 10; // max 10deg
    const rotateY = ((x - centerX) / centerX) * 10;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      transition: 'transform 0.1s ease',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.5), 0 0 25px rgba(212, 175, 55, 0.15)'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)',
      boxShadow: 'none'
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group relative rounded-2xl bg-[#0d0d0e]/90 border border-white/[0.04] p-5 overflow-hidden transition-all duration-300 flex flex-col justify-between min-h-[420px]"
    >
      {/* Glow background effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-1" />
      <div className="absolute -top-10 -left-10 w-24 h-24 bg-gold-accent/5 rounded-full filter blur-xl group-hover:bg-gold-accent/15 transition-all duration-500 pointer-events-none" />

      {/* Image Header wrapper with scale */}
      <div className="relative h-44 rounded-xl overflow-hidden mb-5 border border-white/[0.03]">
        <img
          src={service.image}
          alt={service.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out fill-current"
        />
        {/* Cost tag */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md border border-[#d4af37]/30 px-3 py-1.5 rounded-lg">
          <span className="text-xs text-gray-400 block tracking-tight uppercase font-mono">от</span>
          <span className="text-[#d4af37] text-sm font-bold font-display">{service.basePrice.toLocaleString()} ₸</span>
        </div>
      </div>

      {/* Title & Desc */}
      <div className="relative z-10 flex-grow">
        <h3 className="font-display text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors duration-300 mb-2">
          {service.title}
        </h3>
        <p className="text-xs text-gray-400 font-light leading-relaxed line-clamp-3">
          {service.description}
        </p>

        {/* Short checklist of specs */}
        <div className="mt-4 space-y-1">
          {service.features.slice(0, 2).map((item, key) => (
            <div key={key} className="flex items-center space-x-2">
              <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
              <span className="text-[10px] text-gray-500 font-mono tracking-wide">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom sliding interactive panel */}
      <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between">
        <button
          onClick={() => onSelectDetails(service)}
          className="text-xs text-[#d4af37] group-hover:underline font-mono tracking-wider flex items-center gap-1 cursor-pointer"
          id={`service-card-details-${service.id}`}
        >
          ПОДРОБНЕЕ →
        </button>

        <button
          onClick={() => onQuickOrder(service.title)}
          className="sm:opacity-0 sm:group-hover:opacity-100 px-4 py-2 text-xs font-semibold text-black bg-[#d4af37] rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] cursor-pointer"
          id={`service-card-buy-${service.id}`}
        >
          ВЫЗВАТЬ МАСТЕРА
        </button>
      </div>
    </motion.div>
  );
}
