import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, ShieldCheck, HelpCircle, Navigation, UserCheck } from 'lucide-react';

interface District {
  id: string;
  name: string;
  russianName: string;
  suburbs: string[];
  arrivalTime: number;
  activeMasters: number;
  baseLocation: string;
  color: string;
  // SVG polygon path
  path: string;
}

const CAPITAL_DISTRICTS: District[] = [
  {
    id: 'esil',
    name: 'Esil',
    russianName: 'Есильский район',
    suburbs: ['ЖК Highvill', 'EXPO Boulevard', 'BI Village', 'ЖК Promenade', 'Триумфальная Арка'],
    arrivalTime: 15,
    activeMasters: 4,
    baseLocation: 'ул. Туркестан / ул. Сыганак',
    color: '#d4af37',
    path: 'M 180,240 L 290,180 L 380,210 L 400,320 L 320,380 L 220,360 Z'
  },
  {
    id: 'nura',
    name: 'Nura',
    russianName: 'Нуринский район',
    suburbs: ['Хан Шатыр', 'ЖК Sensata', 'пр. Туран', 'ЖК Vela Garden', 'Коргалжынская трасса'],
    arrivalTime: 20,
    activeMasters: 3,
    baseLocation: 'пр. Кабанбай Батыра / ТРЦ Азия Парк',
    color: '#aa611f',
    path: 'M 80,230 L 180,240 L 220,360 L 160,390 L 70,320 Z'
  },
  {
    id: 'almaty',
    name: 'Almaty',
    russianName: 'Алматинский район',
    suburbs: ['Юго-Восток', 'пр. Б. Момышулы', 'ТД Евразия', 'пр. Тауелсыздык', 'ЖК Хайвил'],
    arrivalTime: 25,
    activeMasters: 3,
    baseLocation: 'пр. Абылай Хана / ул. Момышулы',
    color: '#c57e29',
    path: 'M 290,180 L 410,120 L 460,200 L 380,210 Z'
  },
  {
    id: 'saryarka',
    name: 'Saryarka',
    russianName: 'Сарыаркинский район',
    suburbs: ['Старый город', 'пр. Республики', 'пр. Сарыарка', 'ЖК Сармат', 'пр. Богенбай Батыра'],
    arrivalTime: 25,
    activeMasters: 2,
    baseLocation: 'пр. Сарыарка / ул. Кенесары',
    color: '#8a461c',
    path: 'M 100,100 L 260,110 L 290,180 L 180,240 L 80,230 Z'
  },
  {
    id: 'baikonur',
    name: 'Baikonur',
    russianName: 'Байконурский район',
    suburbs: ['ул. Бараева', 'Технопарк', 'пр. Аль-Фараби', 'Рынок Артем', 'ул. Валиханова'],
    arrivalTime: 30,
    activeMasters: 2,
    baseLocation: 'ул. Сейфуллина / ул. Бараева',
    color: '#5c2c18',
    path: 'M 260,110 L 410,120 L 290,180 Z'
  }
];

export default function InteractiveMap() {
  const [selectedDistrict, setSelectedDistrict] = useState<District>(CAPITAL_DISTRICTS[0]);
  const [etaProgress, setEtaProgress] = useState(100);

  // Restart ETA progress animation whenever selected district changes
  useEffect(() => {
    setEtaProgress(0);
    const interval = setTimeout(() => {
      setEtaProgress(100);
    }, 100);
    return () => clearTimeout(interval);
  }, [selectedDistrict]);

  return (
    <section id="interactive-map" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Интерактивная карта</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Покрытие по <span className="gold-gradient-text">всей Астане</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Наши дежурные мастера базируются во всех точках столицы. Кликните на район, чтобы увидеть точное время выезда.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* SVG Map (8 Cols on Large) */}
          <div className="lg:col-span-7 flex justify-center w-full" id="svg-map-container">
            <div className="relative w-full max-w-[500px] aspect-square rounded-2xl bg-white/[0.02] border border-white/[0.05] p-6 flex flex-col items-center justify-center overflow-hidden">
              
              {/* Grid backdrop graph */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:30px_30px] opacity-30" />
              
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full relative z-10 select-none cursor-pointer"
              >
                {/* SVG Definitions */}
                <defs>
                  {CAPITAL_DISTRICTS.map((dst) => (
                    <radialGradient key={`grad-${dst.id}`} id={`grad-${dst.id}`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={dst.color} stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#030303" stopOpacity="0.1" />
                    </radialGradient>
                  ))}
                </defs>

                {/* Draw Districts Polygons */}
                {CAPITAL_DISTRICTS.map((district) => (
                  <g
                    key={district.id}
                    onClick={() => setSelectedDistrict(district)}
                    className="focus:outline-none"
                    id={`district-svg-group-${district.id}`}
                  >
                    <motion.path
                      d={district.path}
                      fill={`url(#grad-${district.id})`}
                      stroke={selectedDistrict.id === district.id ? '#d4af37' : 'rgba(212,175,55,0.2)'}
                      strokeWidth={selectedDistrict.id === district.id ? '2.5' : '1.2'}
                      whileHover={{ strokeWidth: 2, fillOpacity: 0.8 }}
                      className="transition-all duration-300"
                    />
                    
                    {/* Centered label helper placeholder dots */}
                    <circle
                      cx={
                        district.id === 'esil' ? 290 :
                        district.id === 'nura' ? 150 :
                        district.id === 'almaty' ? 385 :
                        district.id === 'saryarka' ? 170 : 310
                      }
                      cy={
                        district.id === 'esil' ? 270 :
                        district.id === 'nura' ? 300 :
                        district.id === 'almaty' ? 170 :
                        district.id === 'saryarka' ? 165 : 130
                      }
                      r="4"
                      fill="#d4af37"
                      className="animate-ping absolute"
                    />
                  </g>
                ))}
              </svg>

              {/* District overlay tags for easier desktop user guide */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span>Масштаб: 1 : 25 000</span>
                <span>Выберите район на карте 🖲️</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Panel (5 Cols) */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDistrict.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="p-6 sm:p-8 rounded-2xl glass-panel border-[#d4af37]/20 shadow-xl relative overflow-hidden"
              >
                {/* Micro logo glow watermark */}
                <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-gold-accent/5 rounded-full filter blur-xl pointer-events-none" />

                <div className="flex items-center space-x-3 mb-6" id="district-info-header">
                  <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {selectedDistrict.russianName}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono tracking-wider font-light uppercase">
                      Astana Division : {selectedDistrict.name}
                    </p>
                  </div>
                </div>

                {/* Big Arrival ETA counter */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-4">
                    <div className="flex items-center space-x-2 text-gray-500 mb-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs uppercase font-mono tracking-wider font-semibold">Время приезда</span>
                    </div>
                    <span className="font-display text-3xl font-black text-[#d4af37]">
                      {selectedDistrict.arrivalTime} мин
                    </span>
                  </div>

                  <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-4">
                    <div className="flex items-center space-x-2 text-gray-500 mb-1">
                      <UserCheck className="w-4 h-4" />
                      <span className="text-xs uppercase font-mono tracking-wider font-semibold">В районе</span>
                    </div>
                    <span className="font-display text-3xl font-black text-white">
                      {selectedDistrict.activeMasters} мастера
                    </span>
                  </div>
                </div>

                {/* Suburbs included */}
                <div className="mb-6">
                  <span className="text-xs uppercase font-mono text-gray-500 tracking-wider block mb-2 font-semibold">
                    Обслуживаемые ЖК и ключевые пункты в районе:
                  </span>
                  <div className="flex flex-wrap gap-1.5" id="district-suburbs-list">
                    {selectedDistrict.suburbs.map((sub, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/[0.04] border border-white/[0.04] text-gray-300 font-light rounded-md px-2.5 py-1"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Base location details */}
                <div className="mb-6 pt-4 border-t border-white/[0.04] text-xs">
                  <span className="text-gray-500 font-mono block uppercase mb-1 font-semibold">Ближайший пункт дислокации мастера:</span>
                  <span className="text-gray-300 flex items-center gap-1.5 font-light">
                    <Navigation className="w-3.5 h-3.5 text-[#d4af37]" />
                    {selectedDistrict.baseLocation}
                  </span>
                </div>

                {/* ETA Simulated progress loader bar */}
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Мастер готов к выезду
                    </span>
                    <span>99.8% Скорость связи</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: `${etaProgress}%` }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="h-full gold-gradient-bg rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
