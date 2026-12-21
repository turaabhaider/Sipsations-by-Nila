import { ArrowRight } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1800&q=80"
        alt="Vibrant colorful drinks and citrus garnish"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#103D2E]/85" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#FAF5EA]">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
          Good Drinks. Great People.{' '}
          <span className="font-script font-normal text-5xl sm:text-6xl text-[#F5C84C]">
            Unforgettable Moments.
          </span>
        </h2>
        <p className="text-base sm:text-lg text-[#FAF5EA]/90 mb-9 max-w-2xl mx-auto">
          Discover the Sipsations experience and let&apos;s make your next gathering something
          special.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#E8759A] px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-white uppercase hover:bg-[#d86187] transition-all"
          >
            Let&apos;s Connect
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#drinks"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#FAF5EA] px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] text-[#103D2E] uppercase hover:bg-white transition-all"
          >
            Explore Our Drinks
          </a>
        </div>
      </div>
    </section>
  );
}