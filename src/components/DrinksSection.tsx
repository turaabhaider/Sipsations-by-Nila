import { motion, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DRINK_SERVICES } from '../data/sipsationsData';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function DrinksSection() {
  return (
    <section id="drinks" className="py-20 lg:py-28 bg-[#FAF5EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#E8759A] uppercase">
            Our Drinks &amp; Services
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#103D2E] tracking-tight">
            Something Special in Every Sip.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#252B28]/75 leading-relaxed">
            Discover refreshing drinks and unforgettable experiences made to bring people together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DRINK_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                className="group rounded-3xl bg-[#FFFDF7] border border-[#103D2E]/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#103D2E]/90 px-3.5 py-1 text-xs font-bold text-[#F5C84C] tracking-wider">
                    {item.number}
                  </span>
                </div>

                <div className="p-7 sm:p-8 flex flex-col flex-1">
                  <div className="w-11 h-11 rounded-2xl bg-[#F5C84C]/25 text-[#103D2E] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#103D2E] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#252B28]/75 leading-relaxed mb-6 flex-1">
                    {item.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#103D2E] uppercase hover:text-[#E8759A] transition-colors"
                  >
                    Discover More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}