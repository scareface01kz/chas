import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { User, Phone, MapPin, ClipboardList, Send, Calendar, CheckCircle2, RefreshCw } from 'lucide-react';

interface ContactFormProps {
  prefilledComment: string;
  prefilledService: string;
  onClearPrefills: () => void;
}

export default function ContactForm({ prefilledComment, prefilledService, onClearPrefills }: ContactFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Сантехника',
    address: '',
    comment: ''
  });

  // Load prefills if they change from parent handlers
  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, service: prefilledService }));
      setStep(2); // Jump to contact details
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledComment) {
      setFormData((prev) => ({ ...prev, comment: prefilledComment }));
      // If calculator comment occurs, prefill it & jump to Contacts step
      setStep(2);
    }
  }, [prefilledComment]);

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable API delivery (takes 2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form variables
      setFormData({
        name: '',
        phone: '',
        service: 'Сантехника',
        address: '',
        comment: ''
      });
      onClearPrefills();
    }, 2000);
  };

  const handleRestart = () => {
    setStep(1);
    setIsSuccess(false);
  };

  return (
    <section id="order-form" className="relative py-24 bg-[#030303] border-b border-white/[0.04]">
      {/* Background radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#d4af37]">Быстрое Бронирование</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6">
            Вызвать <span className="gold-gradient-text">мастера</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            Оставьте свои координаты ниже. Наша интеллектуальная система подберет идеального инженера за 30 секунд.
          </p>
        </div>

        {/* Outer Form Card Layout */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0d0d0e] via-black to-[#0d0d0e] border border-[#d4af37]/20 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden min-h-[480px]">
          
          {/* Progress Indicator line */}
          {!isSuccess && (
            <div className="mb-10 flex items-center justify-between" id="form-stepper-progress">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border ${
                      step >= s
                        ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-md shadow-gold-accent/10'
                        : 'bg-white/[0.02] text-gray-500 border-white/[0.05]'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`h-[1px] flex-1 mx-3 transition-colors duration-500 ${
                        step > s ? 'bg-[#d4af37]' : 'bg-white/[0.05]'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            {isSuccess ? (
              // Success checkout screen
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12 flex flex-col items-center justify-center"
                id="booking-success-screen"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                  <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">Заявка успешно принята!</h3>
                <p className="text-gray-400 text-xs sm:text-sm font-light max-w-sm leading-relaxed mb-8">
                  Ближайший свободный дежурный мастер в вашем районе уже подготавливает инструменты. Ожидайте телефонный звонок в течение 5 минут.
                </p>
                
                <button
                  onClick={handleRestart}
                  className="px-6 py-3 rounded-xl border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono font-bold flex items-center gap-2 hover:bg-white/5 transition-colors cursor-pointer"
                  id="restart-form-btn"
                >
                  <RefreshCw className="w-4 h-4" /> Оформить еще одну заявку
                </button>
              </motion.div>
            ) : isSubmitting ? (
              // Sending loader view
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20 flex flex-col items-center justify-center"
                id="booking-loader"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#d4af37] animate-spin mb-6" />
                <h3 className="font-display text-lg font-bold text-white mb-1">Связываемся со спутником...</h3>
                <p className="text-xs text-gray-500 font-mono">Анализируем свободные экипажи в Астане...</p>
              </motion.div>
            ) : (
              // Actual Multi-step form values
              <form onSubmit={step === 3 ? handleSubmit : handleNext} id="booking-multistep-form">
                
                {/* STEP 1: SERVICE TYPE */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#d4af37] mb-1 block">Шаг 1 из 3</span>
                      <h3 className="font-display text-xl font-bold text-white">Какая услуга вам требуется?</h3>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {['Сантехника', 'Электрика', 'Сборка мебели', 'Бытовая техника', 'Мелкий ремонт', 'Другое'].map((srv) => (
                        <div
                          key={srv}
                          onClick={() => updateField('service', srv)}
                          className={`p-4 rounded-xl cursor-pointer border text-center transition-all duration-300 flex items-center justify-center min-h-[64px] ${
                            formData.service === srv
                              ? 'bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]'
                              : 'bg-white/[0.01] border-white/[0.05] text-gray-400 hover:border-white/20'
                          }`}
                        >
                          <span className="text-xs font-bold font-display uppercase tracking-wide">{srv}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-3.5 rounded-xl gold-gradient-bg text-black text-xs font-bold uppercase tracking-wider cursor-pointer"
                        id="form-next-step-1"
                      >
                        Далее →
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: PERSONAL CONTACTS */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#d4af37] mb-1 block">Шаг 2 из 3</span>
                      <h3 className="font-display text-xl font-bold text-white">Укажите контактные данные</h3>
                    </div>

                    <div className="space-y-4">
                      {/* Name input */}
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="text"
                          required
                          placeholder="Ваше имя"
                          value={formData.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          className="w-full pl-12 pr-4 py-3.5 bg-white/[0.01] border border-white/[0.08] focus:border-[#d4af37]/30 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-300"
                          id="form-input-name"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="tel"
                          required
                          placeholder="Номер телефона (+7 771 424...)"
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="w-full pl-12 pr-4 py-3.5 bg-white/[0.01] border border-white/[0.08] focus:border-[#d4af37]/30 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-300"
                          id="form-input-phone"
                        />
                      </div>
                    </div>

                    <div className="pt-6 flex justify-between">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                        id="form-back-step-2"
                      >
                        ← Назад
                      </button>
                      <button
                        type="submit"
                        disabled={!formData.name || !formData.phone}
                        className={`px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                          formData.name && formData.phone
                            ? 'gold-gradient-bg text-black cursor-pointer'
                            : 'bg-white/5 text-gray-600 border border-white/5 cursor-not-allowed'
                        }`}
                        id="form-next-step-2"
                      >
                        Далее →
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: DETAILS & COMMENT */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#d4af37] mb-1 block">Шаг 3 из 3</span>
                      <h3 className="font-display text-xl font-bold text-white">Адрес прибытия мастера</h3>
                    </div>

                    <div className="space-y-4">
                      {/* Address input */}
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="text"
                          required
                          placeholder="Адрес в Астане (ул., д., кв., ЖК)"
                          value={formData.address}
                          onChange={(e) => updateField('address', e.target.value)}
                          className="w-full pl-12 pr-4 py-3.5 bg-white/[0.01] border border-white/[0.08] focus:border-[#d4af37]/30 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-300"
                          id="form-input-address"
                        />
                      </div>

                      {/* Comment input details */}
                      <div className="relative">
                        <ClipboardList className="absolute left-4 top-4 w-4 h-4 text-gray-500" />
                        <textarea
                          placeholder="Опишите задачу подробнее (необязательно)"
                          value={formData.comment}
                          onChange={(e) => updateField('comment', e.target.value)}
                          rows={4}
                          className="w-full pl-12 pr-4 py-3.5 bg-white/[0.01] border border-white/[0.08] focus:border-[#d4af37]/30 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-300 resize-none font-light"
                          id="form-input-comment"
                        />
                      </div>
                    </div>

                    <div className="pt-6 flex justify-between">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                        id="form-back-step-3"
                      >
                        ← Назад
                      </button>
                      <button
                        type="submit"
                        disabled={!formData.address}
                        className={`px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 ${
                          formData.address
                            ? 'gold-gradient-bg text-black hover:shadow-lg hover:shadow-gold-accent/10 cursor-pointer'
                            : 'bg-white/5 text-gray-600 border border-white/5 cursor-not-allowed'
                        }`}
                        id="form-submit-full"
                      >
                        <Send className="w-4 h-4" /> Отправить заказ
                      </button>
                    </div>
                  </motion.div>
                )}

              </form>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
