import { Wrench, Shield, MessageCircle, Phone, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer-block" className="relative bg-[#020202] py-16 border-t border-white/[0.04]">
      {/* Glow highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-gold-accent/2 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start mb-12">
          
          {/* Logo Column */}
          <div className="md:col-span-1 flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg gold-gradient-bg flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <Wrench className="w-4 h-4 text-black stroke-[2.5]" />
              </div>
              <span className="font-display font-black text-lg tracking-wider text-white">
                МУЖ<span className="text-[#d4af37]">НА</span>ЧАС
              </span>
            </div>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Премиальный сервис бытового ремонта и мелкого инженерного монтажа на дому в Астане. Выезд от 30 минут. Гарантия до 12 месяцев.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Навигация</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li><a href="#services" className="hover:text-[#d4af37] transition-colors">Наши услуги</a></li>
              <li><a href="#calculator" className="hover:text-[#d4af37] transition-colors">Калькулятор цен</a></li>
              <li><a href="#advantages" className="hover:text-[#d4af37] transition-colors">Преимущества</a></li>
              <li><a href="#portfolio" className="hover:text-[#d4af37] transition-colors">Выполненные работы</a></li>
              <li><a href="#faq" className="hover:text-[#d4af37] transition-colors">Вопросы и Ответы</a></li>
            </ul>
          </div>

          {/* Legal Pages Column */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Юридическая информация</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li><a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-[#d4af37] transition-colors">Политика конфиденциальности</a></li>
              <li><a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-[#d4af37] transition-colors">Пользовательское соглашение</a></li>
              <li><a href="#guarantees" className="hover:text-[#d4af37] transition-colors">Гарантии и Возвраты</a></li>
              <li><span className="text-gray-600 block">Лицензия №240A-AST/PR</span></li>
            </ul>
          </div>

          {/* Socials & Contacts Column */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Контакты в Астане</h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed mb-4">
              ул. Динмухамеда Кунаева, д. 12/1 <br />
              Тел: +7 771 424 42 51 (WhatsApp) <br />
              Email: info@muzh-na-chas.kz
            </p>
            {/* Embedded Micro Schema.org metadata for SEO optimization rendering */}
            <div className="hidden" id="seo-schema-markup">
              <span className="p-name">Муж на час Астана - Премиум</span>
              <span className="p-locality">Astana</span>
              <span className="p-country-name">Kazakhstan</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-mono gap-4 w-full">
          <span>
            © {new Date().getFullYear()} МУЖ НА ЧАС АСТАНА. Все права защищены.
          </span>

          <span className="flex items-center gap-1">
            Разработка с любовью в Казахстане <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" />
          </span>
        </div>
      </div>
    </footer>
  );
}
