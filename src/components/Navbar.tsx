import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Martini, Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/sipsationsData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 flex items-center justify-between gap-4 ${
          scrolled
            ? 'max-w-6xl rounded-full bg-[#FFFDF7]/92 backdrop-blur-xl shadow-lg shadow-[#103D2E]/10 border border-[#103D2E]/12 px-5 py-2.5'
            : 'max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8 py-5'
        }`}
      >
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              scrolled
                ? 'bg-[#103D2E] text-[#F5C84C] group-hover:bg-[#E8759A] group-hover:text-white'
                : 'bg-[#FAF5EA]/15 backdrop-blur-md border border-[#F5C84C]/40 text-[#F5C84C] group-hover:bg-[#E8759A] group-hover:border-[#E8759A] group-hover:text-white'
            }`}
          >
            <Martini className="w-5 h-5" />
          </div>
          <div className="leading-none">
            <span
              className={`block font-serif text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                scrolled ? 'text-[#103D2E]' : 'text-[#FAF5EA]'
              }`}
            >
              Sipsations
            </span>
            <span className="block font-script text-lg text-[#E8759A] -mt-1">
              by Nila
            </span>
          </div>
        </a>

        {/* Center Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-300 ${
            scrolled
              ? 'bg-transparent'
              : 'bg-[#103D2E]/45 backdrop-blur-md border border-[#FAF5EA]/15'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.06em] uppercase transition-all ${
                scrolled
                  ? 'text-[#252B28] hover:text-[#103D2E] hover:bg-[#103D2E]/6'
                  : 'text-[#FAF5EA]/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className={`group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase transition-all ${
              scrolled
                ? 'bg-[#103D2E] text-[#FAF5EA] hover:bg-[#E8759A] hover:text-white'
                : 'bg-[#E8759A] text-white shadow-lg shadow-black/20 hover:bg-[#FAF5EA] hover:text-[#103D2E]'
            }`}
          >
            Let&apos;s Connect
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className={`lg:hidden p-2 rounded-full transition-colors ${
            scrolled
              ? 'text-[#103D2E] hover:bg-[#FAF5EA]'
              : 'text-[#FAF5EA] bg-[#103D2E]/50 backdrop-blur-md border border-[#FAF5EA]/20'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-3 sm:mx-6 mt-2 rounded-3xl overflow-hidden bg-[#103D2E]/96 backdrop-blur-xl border border-[#FAF5EA]/15 shadow-2xl"
          >
            <div className="px-5 py-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide text-[#FAF5EA] hover:bg-white/10 hover:text-[#F5C84C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 mt-3 rounded-full bg-[#E8759A] py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase hover:bg-[#d86187] transition-colors"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only">{BRAND.name}</span>
    </header>
  );
}