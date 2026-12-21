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

export function CommunitySection() {
  return (
    <section id="experience" className="bg-[#103D2E] text-[#FAF5EA]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[380px] lg:min-h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=85"
            alt="Friends celebrating together and raising drinks at an outdoor gathering"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="px-6 py-16 sm:px-12 lg:px-16 lg:py-24 flex flex-col justify-center"
        >
          <span className="font-script text-3xl sm:text-4xl text-[#F5C84C] mb-2">
            Signature Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            More Than Drinks. It&apos;s a <span className="text-[#E8759A]">Community.</span>
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-[#FAF5EA]/85 leading-relaxed mb-9 max-w-xl">
            <p>
              At Sipsations by Nila, every drink is an opportunity to connect. From lively
              celebrations and special occasions to casual gatherings, we believe great drinks
              bring people together.
            </p>
            <p>
              Our passion goes beyond crafting refreshing lemonades and creative cocktails.
              It&apos;s about creating experiences, celebrating culture, sparking conversations, and
              building connections through every sip.
            </p>
          </div>
          <div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E8759A] px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-white uppercase shadow-lg hover:bg-[#d86187] transition-all"
            >
              Join the Sipsations Experience
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}