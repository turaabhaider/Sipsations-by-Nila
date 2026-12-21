import { motion, type Variants } from 'framer-motion';
import { Mail, MapPin, Share2, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/sipsationsData';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF5EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-[#E8759A] uppercase">
              Location &amp; Contact
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#103D2E] mb-4">
              Ready to Experience Sipsations?
            </h2>
            <p className="text-base text-[#252B28]/75 leading-relaxed mb-8">
              Have an event coming up, looking for a refreshing drink, or interested in connecting
              with us? We&apos;d love to hear from you.
            </p>

            <div className="space-y-4 mb-8">
              <a
                href={BRAND.emailHref}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFFDF7] border border-[#103D2E]/10 hover:border-[#E8759A] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#103D2E] text-[#F5C84C] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#252B28]/60">
                    Email
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[#103D2E] break-all">
                    {BRAND.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFFDF7] border border-[#103D2E]/10">
                <div className="w-10 h-10 rounded-xl bg-[#103D2E] text-[#F5C84C] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#252B28]/60">
                    Location
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-[#103D2E]">
                    {BRAND.location}
                  </span>
                  <span className="block text-xs text-[#252B28]/70 mt-0.5">{BRAND.presence}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={BRAND.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#103D2E] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-[#FAF5EA] uppercase hover:bg-[#E8759A] hover:text-white transition-all"
              >
                <Mail className="w-4 h-4" />
                Email Sipsations
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E8759A] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-white uppercase hover:bg-[#d86187] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                Follow on Instagram
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#103D2E] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-[#103D2E] uppercase hover:bg-[#103D2E] hover:text-[#FAF5EA] transition-all"
              >
                <Share2 className="w-4 h-4" />
                Connect on Facebook
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Map Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-2xl font-bold text-[#103D2E]">Find Your Next Sip.</h3>
              <span className="text-xs font-bold tracking-[0.14em] text-[#E8759A] uppercase">
                Greensboro, NC
              </span>
            </div>
            <div className="relative flex-1 min-h-[420px] rounded-3xl overflow-hidden border border-[#103D2E]/15 shadow-lg bg-[#FFFDF7]">
              <iframe
                title="Sipsations by Nila Greensboro NC Map"
                src={BRAND.mapEmbedUrl}
                className="w-full h-full min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-2xl bg-[#103D2E]/95 backdrop-blur-md p-4 text-[#FAF5EA] shadow-lg">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C84C]">
                  Greensboro, North Carolina
                </p>
                <p className="text-xs sm:text-sm font-medium mt-1 leading-snug">
                  Find us at Four Seasons Mall and at local vendor pop-up events.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}