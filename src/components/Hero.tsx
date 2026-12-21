import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Citrus, Sparkles, Users } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#103D2E] text-[#FAF5EA] overflow-hidden"
    >
      {/* Full-bleed drink photography */}
      <motion.img
        src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=2000&q=85"
        alt="Colorful specialty lemonades and cocktails garnished with fresh citrus and mint"
        initial={{ scale: 1.06 }}
        animate={{ scale: [1.06, 1.02, 1.06] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Editorial emerald scrim + seamless bottom blend */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#103D2E] via-[#103D2E]/82 to-[#103D2E]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#103D2E] to-transparent"
      />

      {/* Moving ambient rings & light sweep */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#F5C84C]/25 border-dashed"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-40%', '150%'] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
        className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-[#FAF5EA]/10 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-[0.26em] text-[#F5C84C] uppercase mb-5"
          >
            Refresh • Connect • Celebrate
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight mb-6"
          >
            Where Community Meets{' '}
            <span className="font-script font-normal text-6xl sm:text-7xl lg:text-8xl text-[#E8759A] inline-block pr-2">
              Cocktails.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="border-l-2 border-[#E8759A] pl-5 text-base sm:text-lg text-[#FAF5EA]/90 leading-relaxed mb-9 max-w-xl"
          >
            From refreshing specialty lemonades and feel-good detox drinks to unforgettable
            mobile bartending experiences, we&apos;re bringing people together one sip at a time.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#drinks"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E8759A] px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-white uppercase shadow-xl shadow-black/25 hover:bg-[#d86187] transition-all"
            >
              Explore Our Drinks
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#bartending"
              className="inline-flex items-center justify-center rounded-full bg-[#FAF5EA]/12 backdrop-blur-md border border-[#FAF5EA]/45 px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-[#FAF5EA] uppercase hover:bg-[#FAF5EA] hover:text-[#103D2E] transition-all"
            >
              Book Our Bartending
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs sm:text-sm font-medium text-[#FAF5EA]/90"
          >
            <span className="flex items-center gap-2">
              <Citrus className="w-4 h-4 text-[#F5C84C]" />
              Fresh &amp; Flavorful Drinks
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F5C84C]" />
              Perfect for Every Occasion
            </span>
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#F5C84C]" />
              Crafted for Community
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}