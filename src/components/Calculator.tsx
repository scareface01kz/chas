import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Sliders, Wrench, RefreshCw, Send, CheckCircle2 } from 'lucide-react';

interface CalculatorProps {
  onOpenBooking: (prefilledComment?: string) => void;
}

export default function Calculator({ onOpenBooking }: CalculatorProps) {
  // Store list of item selections: { serviceId: quantity }
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [includeMaterials, setIncludeMaterials] = useState<boolean>(false);
  const [customDescription, setCustomDescription] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [animatedTotal, setAnimatedTotal] = useState<number>(0);

  // Default calculator services (subset of real ones for ease of UI layout)
  const calcServices = SERVICES.slice(0, 8);

  // Compute Raw Totals
  const rawTotal = Object.entries(SelectionsFormula()).reduce((sum, [id, qty]) => {
    const service = SERVICES.find((s) => s.id === id);
    if (!service) return sum;
    return sum + (service.basePrice * qty);
  }, 0);

  function SelectionsFormula() {
    return selections;
  }

  // Calculate discount based on selection count
  const selectionCount = Object.values(selections).reduce((acc, q) => acc + q, 0);
  useEffect(() => {
    let disc = 0;
    if (selectionCount >= 2 && selectionCount < 4) disc = 10; // 10% discount for 2-3 services
    if (selectionCount >= 4) disc = 15; // 15% discount for 4+ services
    setDiscountPercent(disc);
  }, [selectionCount]);

  // Handle final total mathematical pricing
  const multiplier = (isUrgent ? 1.2 : 1.0) + (includeMaterials ? 0.3 : 0.0);
  const finalCalculatedPrice = Math.round(rawTotal * (1 - discountPercent / 100) * multiplier);

  // Smooth ease-to price numbers animation
  useEffect(() => {
    let start = animatedTotal;
    const end = finalCalculatedPrice;
    if (start === end) return;
    
    const steps = 15;
    const increment = (end - start) / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setAnimatedTotal((prev) => {
        if (currentStep >= steps) {
          clearInterval(interval);
          return end;
        }
        return Math.round(start + (increment * currentStep));
      });
    }, 20);

    return () => clearInterval(interval);
  }, [finalCalculatedPrice]);

  const toggleSelection = (serviceId: string) => {
    setSelections((prev) => {
      const copy = { ...prev };
      if (copy[serviceId]) {
        delete copy[serviceId];
      } else {
        copy[serviceId] = 1;
      }
      return copy;
    });
  };

  const updateQuantity = (serviceId: string, delta: number) => {
    setSelections((prev) => {
      const copy = { ...prev };
      const current = copy[serviceId] || 0;
      const next = current + delta;
      
      if (next <= 0) {
        delete copy[serviceId];
      } else {
        copy[serviceId] = next;
      }
      return copy;
    });
  };

  const resetSelections = () => {
    setSelections({});
    setIsUrgent(false);
    setIncludeMaterials(false);
    setCustomDescription('');
  };

  const handleOrderSubmit = () => {
    // Compile details text
    const selectedText = Object.entries(selections)
      .map(([id, qty]) => {
        const item = SERVICES.find((s) => s.id === id);
        return `${item?.title} (кол-во: ${qty})`;
      })
      .join(', ');

    const compiledMessage = `Расчет калькулятора: ${selectedText || 'индивидуальный заказ'}. Срочно: ${
      isUrgent ? 'Да' : 'Нет'
    }. Расходники: ${includeMaterials ? 'Ваши' : 'Клиента'}. Итого: ~${animatedTotal.toLocaleString()} ₸.${
      customDescription ? ` Комментарий: ${customDescription}` : ''
    }`;

    onOpenBooking(compiledMessage);
  };

  return (
    <section id="calculator" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Lights background watermarks */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-gold-accent/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-600/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Интерактивный сметчик</span>
          <h2 className="font-display text-4xl font-extrabold text-white mt-3 mb-6">
            Калькулятор <span className="gold-gradient-text">стоимости</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Укажите необходимые виды работ. Наша система рассчитает финальную стоимость с учетом скидки на объем.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="calculator-workbench">
          
          {/* Services Checklist Grid (7 Cols on Large) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-500 font-bold">Выберите услуги из списка:</span>
              <button
                onClick={resetSelections}
                className="text-xs text-gray-500 hover:text-[#d4af37] flex items-center gap-1.5 transition-colors font-mono uppercase cursor-pointer"
                id="calc-reset-btn"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Сбросить всё
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="calc-services-checklist">
              {calcServices.map((service) => {
                const qty = selections[service.id] || 0;
                const isSelected = qty > 0;

                return (
                  <div
                    key={service.id}
                    onClick={() => toggleSelection(service.id)}
                    className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 flex items-center justify-between ${
                      isSelected
                        ? 'bg-white/[0.03] border-[#d4af37]/45 shadow-sm shadow-gold-accent/5'
                        : 'bg-white/[0.01] border-white/[0.05] hover:border-white/15'
                    }`}
                    id={`calc-card-item-${service.id}`}
                  >
                    <div className="flex-1 pr-3">
                      <span className="block font-display text-sm font-semibold text-white tracking-tight line-clamp-1">
                        {service.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#d4af37] block mt-0.5">
                        {service.basePrice.toLocaleString()} ₸
                      </span>
                    </div>

                    {/* Checkbox or Quantity Controller */}
                    <div onClick={(e) => e.stopPropagation()} className="flex items-center space-x-2">
                      {isSelected ? (
                        <div className="flex items-center bg-black border border-[#d4af37]/30 rounded-lg overflow-hidden py-1 px-1.5">
                          <button
                            onClick={() => updateQuantity(service.id, -1)}
                            className="px-2 text-[#d4af37] hover:bg-white/5 rounded text-xs font-bold font-mono"
                          >
                            -
                          </button>
                          <span className="px-2 text-white font-mono text-xs font-bold">{qty}</span>
                          <button
                            onClick={() => updateQuantity(service.id, 1)}
                            className="px-2 text-[#d4af37] hover:bg-white/5 rounded text-xs font-bold font-mono"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-md border border-white/20 flex items-center justify-center text-transparent hover:border-[#d4af37]/50">
                          ✓
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom Notes / Extra instructions */}
            <div className="pt-4">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-500 font-bold block mb-2">
                Дополнительные инструкции или другие работы:
              </span>
              <textarea
                placeholder="Например: Повесить 2 полки, отремонтировать ручку балконной двери и заменить кран..."
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                rows={3}
                className="w-full bg-white/[0.01] border border-white/[0.08] focus:border-[#d4af37]/30 rounded-xl p-4 text-xs placeholder-gray-600 text-white outline-none transition-all duration-300 resize-none font-light"
                id="calc-custom-input"
              />
            </div>
          </div>

          {/* Pricing readout card (5 Cols on Large) */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl glass-panel border-[#d4af37]/25 shadow-xl relative overflow-hidden">
              <h3 className="font-display text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Sliders className="w-4.5 h-4.5 text-[#d4af37]" /> Детализация сметы
              </h3>

              {/* Selection Summary */}
              <div className="space-y-4 mb-6" id="calc-summary-section">
                {selectionCount === 0 ? (
                  <p className="text-xs text-gray-500 font-light italic">Выберите хотя бы одну позицию для автоматического расчета цены.</p>
                ) : (
                  Object.entries(selections).map(([id, qty]) => {
                    const item = SERVICES.find((s) => s.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="flex justify-between items-center text-xs">
                        <span className="text-gray-300 font-light line-clamp-1 flex-1 pr-4">{item.title}</span>
                        <span className="text-gray-400 font-mono whitespace-nowrap">{qty} x {item.basePrice.toLocaleString()} ₸</span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Multipliers & toggles */}
              <div className="space-y-3.5 pt-4 border-t border-white/[0.04] mb-6">
                {/* Toggle: Urgent booking */}
                <label className="flex items-center justify-between cursor-pointer p-2.5 rounded-lg bg-white/[0.01] border border-white/[0.04]">
                  <div>
                    <span className="text-xs font-semibold text-white block">Срочный выезд мастера</span>
                    <span className="text-[10px] text-gray-500 font-mono">Выезд в течение 30 минут (+20% к смете)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isUrgent}
                    onChange={(e) => setIsUrgent(e.target.checked)}
                    className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                  />
                </label>

                {/* Toggle: Material purchase assistance */}
                <label className="flex items-center justify-between cursor-pointer p-2.5 rounded-lg bg-white/[0.01] border border-white/[0.04]">
                  <div>
                    <span className="text-xs font-semibold text-white block">Закуп расходных материалов</span>
                    <span className="text-[10px] text-gray-500 font-mono">Мастер купит нужные фитинги / крепеж за вас</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeMaterials}
                    onChange={(e) => setIncludeMaterials(e.target.checked)}
                    className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                  />
                </label>
              </div>

              {/* Discount progress indicator bar */}
              <div className="mb-6 p-4 rounded-xl bg-[#d4af37]/5 border border-[#d4af37]/15">
                <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                  <span className="text-white">Скидка за объем работ:</span>
                  <span className="text-[#d4af37] font-mono text-sm">{discountPercent}%</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full gold-gradient-bg"
                    style={{ width: `${discountPercent === 0 ? 0 : discountPercent === 10 ? 60 : 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-500 mt-1 block">
                  {selectionCount < 2 ? 'Добавьте еще 1 услугу для получения скидки 10%' :
                   selectionCount < 4 ? 'Добавьте еще 2 услуги для получения скидки 15%' : 'Максимальный бонус получен!'}
                </span>
              </div>

              {/* Total animated readout */}
              <div className="pt-6 border-t border-white/[0.04] flex items-baseline justify-between mb-8">
                <span className="text-sm font-semibold text-white">Предварительный итог:</span>
                <div className="text-right">
                  <span className="text-2xl sm:text-3.5xl font-display font-black text-[#d4af37] tracking-tight">
                    {animatedTotal.toLocaleString()} ₸
                  </span>
                  <span className="text-[9px] text-gray-500 block uppercase font-mono mt-1 tracking-wider">
                    *Включает выезд, работу и гарантию
                  </span>
                </div>
              </div>

              {/* Dynamic submit CTA button */}
              <button
                disabled={selectionCount === 0 && !customDescription}
                onClick={handleOrderSubmit}
                className={`w-full py-4 rounded-xl font-semibold text-center text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 ${
                  selectionCount > 0 || customDescription
                    ? 'gold-gradient-bg text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] cursor-pointer'
                    : 'bg-white/5 text-gray-600 border border-white/5 cursor-not-allowed'
                }`}
                id="calc-submit-booking-btn"
              >
                <Send className="w-4 h-4" /> Отправить заказ мастеру
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
