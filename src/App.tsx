import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';

// Import All 22 Premium Sections
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import TrustMarquee from './components/TrustMarquee';
import Services from './components/Services';
import InteractiveMap from './components/InteractiveMap';
import Calculator from './components/Calculator';
import Advantages from './components/Advantages';
import BeforeAfter from './components/BeforeAfter';
import Portfolio from './components/Portfolio';
import Timeline from './components/Timeline';
import VideoReviews from './components/VideoReviews';
import Testimonials from './components/Testimonials';
import Guarantees from './components/Guarantees';
import Team from './components/Team';
import AccordionFAQ from './components/AccordionFAQ';
import SpecialOffer from './components/SpecialOffer';
import Partners from './components/Partners';
import Blog from './components/Blog';
import ContactForm from './components/ContactForm';
import FinalCTA from './components/FinalCTA';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

export default function App() {
  const [prefilledComment, setPrefilledComment] = useState('');
  const [prefilledService, setPrefilledService] = useState('');

  // Central trigger to prefill and scroll down safely
  const handleBookingPrefill = (serviceName?: string, customComment?: string) => {
    if (serviceName) {
      setPrefilledService(serviceName);
    }
    if (customComment) {
      setPrefilledComment(customComment);
    } else if (serviceName) {
      setPrefilledComment(`Интересует услуга: ${serviceName}`);
    }

    // Smooth scroll down to form section
    const formElement = document.getElementById('order-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const clearPrefills = () => {
    setPrefilledComment('');
    setPrefilledService('');
  };

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen relative font-sans antialiased selection:bg-[#C5A059]/30 selection:text-white overflow-x-hidden">
      
      {/* 22 Layer Blocks Core Layout */}
      <Header />
      
      <main>
        {/* Block 1 */}
        <Hero />
        
        {/* Block 3 - Trust Tape */}
        <TrustMarquee />
        
        {/* Block 2 - Stats counter */}
        <Stats />
        
        {/* Block 4 - 12 Big Service cards */}
        <Services onOpenBooking={(srv) => handleBookingPrefill(srv)} />
        
        {/* Block 5 - Interactive Astana coverage Map */}
        <InteractiveMap />
        
        {/* Block 6 - Price Calculator */}
        <Calculator onOpenBooking={(msg) => handleBookingPrefill('Другое', msg)} />
        
        {/* Block 7 - Advantages list info */}
        <Advantages />
        
        {/* Block 8 - Before / After Slide comparisons */}
        <BeforeAfter />
        
        {/* Block 9 - Portfolio Masonry Gallery */}
        <Portfolio />
        
        {/* Block 10 - Timeline workflows */}
        <Timeline />
        
        {/* Block 11 - Video Reviews hover play */}
        <VideoReviews />
        
        {/* Block 12 - Testimonials Slider */}
        <Testimonials />
        
        {/* Block 13 - Warranties certifications details */}
        <Guarantees />
        
        {/* Block 14 - Certified master team flips */}
        <Team onOpenBooking={(masterNameStr) => handleBookingPrefill('Другое', masterNameStr)} />
        
        {/* Block 15 - Collapsible FAQ Drawers */}
        <AccordionFAQ />
        
        {/* Block 16 - Discount special promo timers */}
        <SpecialOffer onOpenBooking={(promoStr) => handleBookingPrefill('Другое', promoStr)} />
        
        {/* Block 17 - Partners logos ticker marquee */}
        <Partners />
        
        {/* Block 18 - Informative articles Blog index */}
        <Blog />
        
        {/* Block 19 - Interactive Multi-Step booking wizard */}
        <ContactForm
          prefilledComment={prefilledComment}
          prefilledService={prefilledService}
          onClearPrefills={clearPrefills}
        />
        
        {/* Block 20 - Direct CTA Dial cards */}
        <FinalCTA />
        
        {/* Block 21 - Contact Address and locator radar */}
        <Contacts />
      </main>

      {/* Block 22 */}
      <Footer />

      {/* ================= PERSISTENT FLOATING HELPER BUTTONS ================= */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3" id="floating-quick-telephonics">
        
        {/* Floating Call Button */}
        <motion.a
          href="tel:+77714244251"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full border border-[#C5A059]/30 bg-black text-[#C5A059] flex items-center justify-center shadow-lg shadow-black/80 hover:border-[#C5A059] transition-all relative group cursor-pointer"
          id="floating-phone-orb"
          aria-label="Call handyman"
        >
          {/* Pulsing indicator aura */}
          <span className="absolute inset-0 rounded-full bg-[#C5A059]/10 animate-ping" />
          <Phone className="w-5 h-5 relative z-10" />
          
          <span className="absolute right-14 bg-black/90 border border-[#C5A059]/30 text-white font-mono text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            +7 771 424 42 51
          </span>
        </motion.a>

        {/* Floating WhatsApp Button */}
        <motion.a
          href="https://wa.me/77714244251"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg shadow-black/80 transition-colors relative group cursor-pointer"
          id="floating-whatsapp-orb"
          aria-label="Chat via WhatsApp"
        >
          {/* Pulsing indicator aura */}
          <span className="absolute inset-0 rounded-full bg-green-500/10 animate-ping" />
          <MessageCircle className="w-5 h-5 relative z-10 fill-current" />
          
          <span className="absolute right-14 bg-black/90 border border-green-500/30 text-white font-mono text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            Написать в чат
          </span>
        </motion.a>

      </div>

    </div>
  );
}
