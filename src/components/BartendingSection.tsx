import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Martini } from 'lucide-react';
import { BARTENDING_HIGHLIGHTS } from '../data/sipsationsData';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function BartendingSection() {
  return (
    <section id="bartending" className="py-20 lg:py-28 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-6"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-[#E8759A] uppercase">
              Mobile Bartending
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#103D2E] leading-tight mb-5">
              Bring the Sipsations Experience to Your Event.
            </h2>
            <p className="text-base sm:text-lg text-[#252B28]/75 leading-relaxed mb-8">
              Planning a birthday, private celebration, party, or special event? Add something
              memorable with a mobile bartending and mixology experience designed to bring flavor
              and excitement to your gathering.
            </p>

            <div className="space-y-4 mb-9">
              {BARTENDING_HIGHLIGHTS.map((highlight) => (
                <div
                  key={highlight.title}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF5EA] border border-[#103D2E]/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#103D2E] text-[#F5C84C] flex items-center justify-center shrink-0">
                    <Martini className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#103D2E]">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-[#252B28]/75">{highlight.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#103D2E] px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-[#FAF5EA] uppercase hover:bg-[#E8759A] hover:text-white transition-all"
            >
              Let&apos;s Plan Your Event
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-6"
          >
            <div className="rounded-[2.25rem] overflow-hidden shadow-xl border border-[#103D2E]/10 aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85"
                alt="Mobile bartending and cocktail preparation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}