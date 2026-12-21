import { Martini } from 'lucide-react';
import { BRAND, FOOTER_LINKS } from '../data/sipsationsData';

export function Footer() {
  return (
    <footer className="bg-[#103D2E] text-[#FAF5EA]/85 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/15">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-[#174A37] text-[#F5C84C] flex items-center justify-center">
                <Martini className="w-4 h-4" />
              </div>
              <span className="font-serif text-lg font-bold text-white uppercase tracking-tight">
                {BRAND.name}
              </span>
            </div>
            <p className="text-sm text-[#FAF5EA]/75">{BRAND.tagline}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5C84C] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FAF5EA]/75 hover:text-[#E8759A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5C84C] mb-4">
              Contact &amp; Social
            </h4>
            <ul className="space-y-2 text-sm text-[#FAF5EA]/75">
              <li>
                <a href={BRAND.emailHref} className="hover:text-white transition-colors break-all">
                  {BRAND.email}
                </a>
              </li>
              <li>{BRAND.location}</li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8759A] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8759A] transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center space-y-1.5 text-xs text-[#FAF5EA]/65">
          <p>© 2026 {BRAND.name}. All Rights Reserved.</p>
          <p>Prototype by Dixio for Sipsations by Nila</p>
        </div>
      </div>
    </footer>
  );
}