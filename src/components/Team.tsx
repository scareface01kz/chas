import { useState } from 'react';
import { motion } from 'motion/react';
import { MASTERS } from '../data';
import { Star, ShieldAlert, Award, Wrench, Clock, CheckCircle2 } from 'lucide-react';

interface TeamProps {
  onOpenBooking: (masterName?: string) => void;
}

export default function Team({ onOpenBooking }: TeamProps) {
  return (
    <section id="team" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Элита Бытового Сервиса</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Наша команда <span className="gold-gradient-text">мастеров</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Вежливые штатные инженеры с пропиской в Астане. Никаких случайных людей с досок объявлений — только сертифицированные специалисты.
          </p>
        </div>

        {/* Flipping cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="team-grid">
          {MASTERS.map((master) => (
            <TeamFlipCard key={master.id} master={master} onBook={onOpenBooking} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Sub-Component: 3D Flipping Card
interface TeamFlipCardProps {
  master: typeof MASTERS[0];
  onBook: (name: string) => void;
}

function TeamFlipCard({ master, onBook }: TeamFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="h-[430px] w-full relative z-10 perspective-1000 cursor-pointer select-none group"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      id={`team-card-wrapper-${master.id}`}
    >
      <div
        className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        
        {/* ================= CARD FRONT SIDE ================= */}
        <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#0d0d0e] border border-white/[0.04] p-5 flex flex-col justify-between overflow-hidden">
          {/* Subtle flare glow */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/40 to-transparent z-1" />

          {/* Master Headshot Image with Zoom on Card Hover */}
          <div className="relative h-64 rounded-xl overflow-hidden mb-4 border border-white/[0.03]">
            <img
              src={master.image}
              alt={master.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 fill-current"
            />
            {/* Rating stamp pin */}
            <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-gold-accent/30 flex items-center gap-1 z-10 text-[10px] font-mono text-[#d4af37]">
              <Star className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" /> {master.rating}
            </div>
          </div>

          <div className="relative z-10 flex-grow">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-1">
              {master.role}
            </span>
            <h3 className="font-display text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors duration-300">
              {master.name}
            </h3>
            <p className="text-[11px] text-[#d4af37] font-mono mt-1 font-light">
              Специализация: {master.specialty.split(',')[0]}
            </p>
          </div>

          <div className="relative z-10 pt-3 border-t border-white/[0.04] flex justify-between items-center text-[10px] font-mono text-gray-400">
            <span>Опыт: {master.experience}</span>
            <span className="text-[#d4af37] animate-pulse">Клик для деталей 🔀</span>
          </div>
        </div>

        {/* ================= CARD BACK SIDE (flipped) ================= */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-b from-[#0d0d0e] to-black border border-[#d4af37]/35 p-6 flex flex-col justify-between overflow-hidden">
          {/* Background gold lighting blur */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold-accent/5 rounded-full filter blur-xl pointer-events-none" />

          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gold-accent/10 flex items-center justify-center text-[#d4af37]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-sm">{master.name}</h4>
                <p className="text-[10.5px] text-[#d4af37] font-mono">{master.role}</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">
              Мастер имеет подтвержденные допуски к сложным электромонтажным и сантехническим работам повышенной опасности.
            </p>

            {/* In-depth metrics stats specs */}
            <div className="space-y-3.5" id="master-flipped-metrics">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-mono uppercase">Опыт работы:</span>
                <span className="text-white font-semibold font-display">{master.experience} непрерывно</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-mono uppercase">Выполнено заказов:</span>
                <span className="text-[#d4af37] font-semibold font-mono">{master.completedJobs}+ шт</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-mono uppercase">Инструмент:</span>
                <span className="text-white text-right font-light line-clamp-1">Hilti / Festool / Bosch</span>
              </div>
              <div className="flex justify-between items-start text-xs">
                <span className="text-gray-500 font-mono uppercase pt-0.5">Спектр задач:</span>
                <span className="text-gray-300 text-right font-light flex-1 pl-4 leading-normal">{master.specialty}</span>
              </div>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onBook(`Вызвать на дом: ${master.name} (${master.role})`);
            }}
            className="w-full py-3 rounded-xl gold-gradient-bg text-black font-semibold text-center text-xs uppercase tracking-wider block transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.45)] cursor-pointer"
            id={`book-master-btn-${master.id}`}
          >
            Выбрать этого мастера
          </button>
        </div>

      </div>
    </div>
  );
}
