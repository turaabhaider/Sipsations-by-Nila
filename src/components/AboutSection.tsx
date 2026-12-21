import { motion, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF5EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-6"
          >
            <div className="rounded-[2.25rem] overflow-hidden shadow-lg border border-[#103D2E]/10 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85"
                alt="Signature beverage garnish and citrus presentation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-6"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-[#E8759A] uppercase">
              Our Story
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#103D2E] mb-6">
              A Little About Sipsations by Nila.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#252B28]/80 leading-relaxed mb-6">
              <p className="font-semibold text-[#103D2E]">Welcome to Sipsations by Nila!</p>
              <p>
                What started as a small dream has grown into a passion for bringing people together
                through refreshing drinks and memorable experiences.
              </p>
              <p>
                From specialty lemonades and detox drinks to creative cocktails and mobile
                bartending, Sipsations is all about flavor, connection, culture, and celebration.
              </p>
              <p>
                Whether you&apos;re stopping by for a refreshing drink or planning something
                special, there&apos;s always a reason to experience Sipsations.
              </p>
            </div>
            <p className="font-script text-4xl text-[#E8759A] mb-8">Sip. Connect. Celebrate.</p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#103D2E] px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-[#FAF5EA] uppercase hover:bg-[#E8759A] hover:text-white transition-all"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}