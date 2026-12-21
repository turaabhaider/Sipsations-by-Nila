import { motion, type Variants } from 'framer-motion';
import { GALLERY_PHOTOS } from '../data/sipsationsData';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function EventsGallerySection() {
  return (
    <section id="events" className="py-20 lg:py-28 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#E8759A] uppercase">
            Events &amp; Community
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#103D2E]">
            Every Gathering Deserves a Great Sip.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#252B28]/75 leading-relaxed">
            From local vendor pop-ups in Greensboro to private celebrations and special gatherings,
            Sipsations by Nila is all about creating moments worth remembering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className={`${photo.spanClass} rounded-3xl overflow-hidden group relative shadow-sm`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}