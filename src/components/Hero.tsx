import { useEffect, useRef } from 'react';
import { Phone, MessageCircle, Wrench, Shield, CheckCircle2, Navigation, Zap, CalendarDays } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'motion/react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Character fade-in typewriter state
  const titleText = 'Муж на час в Астане';
  const subtitleText = 'Решим любую бытовую задачу за один визит';

  // Interactive mouse feedback
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Transform values for interactive tilt
  const rotateX = useTransform(mouseY, [-500, 500], [4, -4]);
  const rotateY = useTransform(mouseX, [-500, 500], [-4, 4]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Canvas particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Spawn gold-dust particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4 - 0.2, // bias floating up
        alpha: Math.random() * 0.6 + 0.2
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background dark vignette
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        100,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.7
      );
      gradient.addColorStop(0, 'rgba(10, 10, 12, 0.2)');
      gradient.addColorStop(1, 'rgba(3, 3, 3, 0.95)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw dust
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Reset if out of boundaries
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Split title characters
  const charVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030303] pt-24"
    >
      {/* Background Interactive Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Cinematic loop or fallback ambient image */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 filter blur-[2px]"
          poster="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"
        >
          {/* Safe royalty-free video from pexels or uncompressed loops */}
          <source
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c05427d2c92337e96b307ec93d15b136&profile_id=139&oauth2_token_id=57447761"
            type="video/mp4"
          />
        </video>
        {/* Soft Radial Gradient highlight */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#030303]/70 to-[#030303]" />
      </div>

      {/* Background radial gold glow lights */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(197,160,89,0.15),transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#C5A059] opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Call to action with motion dynamics */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          id="hero-content-block"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full w-max mx-auto lg:mx-0 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]"></span>
            </span>
            <span className="text-[10px] sm:text-xs uppercase font-mono tracking-[0.2em] text-[#C5A059] font-bold">
              ВЫЕЗД В АСТАНЕ ЗА 30 МИНУТ
            </span>
          </motion.div>

          {/* Title letter-by-letter / Immersive Display typography */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter text-white mb-6">
            МУЖ НА ЧАС<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#C5A059] to-[#8E6F3E]">
              В АСТАНЕ
            </span>
          </h1>

          {/* Fade-in subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base sm:text-lg text-white/50 mb-10 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
          >
            Премиальный сервис бытового ремонта. Решим любую задачу: от сантехники до сборки мебели за один визит.
          </motion.p>

          {/* Action buttons with high microinteractions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href="#order-form"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#C5A059] text-black font-extrabold text-sm uppercase tracking-wider text-center hover:bg-[#e3bd69] hover:shadow-[0_0_30px_rgba(197,160,89,0.3)] transition-all duration-300 relative group overflow-hidden cursor-pointer"
              id="hero-book-master-btn"
            >
              Вызвать мастера на дом
            </a>
            
            <a
              href="https://wa.me/77714244251"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-black/40 border border-green-500/30 hover:border-green-400 hover:bg-green-950/20 text-green-400 font-semibold text-center flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer"
              id="hero-whatsapp-link"
            >
              <MessageCircle className="w-5 h-5 text-green-400" />
              Написать в WhatsApp
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Floating Graphic Card Layout simulating key categories */}
        <div className="lg:col-span-5 relative min-h-[400px] flex items-center justify-center" id="hero-interactive-cards-area">
          {/* Ambient Glow */}
          <div className="absolute w-72 h-72 rounded-full bg-gold-accent/5 filter blur-3xl" />

          {/* Floating cards configured staggered */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-md relative z-10 p-4">
            
            {/* Card 1: Plumbing */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.2 },
                y: { repeat: Infinity, duration: 4, ease: 'easeInOut' }
              }}
              whileHover={{ scale: 1.05 }}
              className="p-5 rounded-2xl glass-panel glass-panel-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-3 text-blue-400">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="font-display text-sm font-semibold text-white">Сантехника</h3>
              <p className="text-[11px] text-gray-400 mt-1">Ремонт протечек, установка смесителей за 1 визит</p>
            </motion.div>

            {/* Card 2: Electrical */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: [0, 12, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.4 },
                y: { repeat: Infinity, duration: 4.5, ease: 'easeInOut' }
              }}
              whileHover={{ scale: 1.05 }}
              className="p-5 rounded-2xl glass-panel glass-panel-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3 text-amber-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-display text-sm font-semibold text-white">Электрика</h3>
              <p className="text-[11px] text-gray-400 mt-1">Освещение, розетки, замена автоматов безопасно</p>
            </motion.div>

            {/* Card 3: Furniture */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.6 },
                y: { repeat: Infinity, duration: 4.2, ease: 'easeInOut' }
              }}
              whileHover={{ scale: 1.05 }}
              className="p-5 rounded-2xl glass-panel glass-panel-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3 text-emerald-400">
                <CalendarDays className="w-5 h-5" />
              </div>
              <h3 className="font-display text-sm font-semibold text-white">Сборка мебели</h3>
              <p className="text-[11px] text-gray-400 mt-1">Сборка кухонь, шкафов, регулировка фасадов</p>
            </motion.div>

            {/* Card 4: Warranty */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.8 },
                y: { repeat: Infinity, duration: 4.8, ease: 'easeInOut' }
              }}
              whileHover={{ scale: 1.05 }}
              className="p-5 rounded-2xl glass-panel border-[#d4af37]/30 shadow-[0_0_15px_rgba(212,175,55,0.05)]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center mb-3 text-[#d4af37]">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-display text-sm font-semibold text-[#d4af37]">Гарантия</h3>
              <p className="text-[11px] text-gray-400 mt-1">До 12 месяцев на все услуги по официальному чеку</p>
            </motion.div>
          </div>

          {/* Quick extra floating badge: Arrival time */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: -5 }}
            transition={{ type: 'spring', stiffness: 100, delay: 1.4 }}
            className="absolute -bottom-2 right-4 bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 border border-red-500/20"
          >
            <Navigation className="w-3.5 h-3.5 animate-pulse" />
            Выезд за 30 минут в Астане!
          </motion.div>
        </div>
      </div>
    </section>
  );
}
