import { useRef } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import { RESTAURANT_CONFIG } from '../data/restaurant';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Specialities', href: '#specialities' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { brand, contact } = RESTAURANT_CONFIG;

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.footer-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.footer-hairline', {
        scaleX: 0,
        transformOrigin: 'center center',
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.footer-hairline',
          start: 'top 94%',
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="bg-[#1A100A] text-[#FFF5E8] pt-16 pb-10 border-t border-[#C49A54]/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="footer-reveal md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C49A54]/60 text-[#C49A54]">
                <UtensilsCrossed className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-tamil text-base font-semibold text-[#FFF5E8]">
                  {brand.tamilName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C49A54]">
                  {brand.englishName}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#FFF5E8]/70 leading-relaxed max-w-md">
              {brand.footerDescription}
            </p>
            <p className="font-tamil text-sm text-[#DFBD7E]">
              {brand.taglineTamil}
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-reveal md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#C49A54]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="nav-link-underline text-[#FFF5E8]/75 hover:text-[#C49A54] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="footer-reveal md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#C49A54]">
              Hospitality Desk
            </h3>
            <div className="space-y-2 text-sm text-[#FFF5E8]/75">
              {contact.addressLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              <p className="pt-1 text-[#DFBD7E]">{contact.phoneDisplay}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#FFF5E8]/55 pt-1">
                {brand.cuisineType}
              </p>
            </div>
          </div>
        </div>

        <div className="footer-hairline gold-hairline opacity-60" />

        <div className="footer-reveal pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF5E8]/55">
          <p>
            © {CURRENT_YEAR} {brand.englishName}. All rights reserved.
          </p>
          <p className="font-tamil text-[#C49A54]/85">
            சுவையில் பாரம்பரியம் • தரத்தில் தனித்துவம்
          </p>
        </div>
      </div>
    </footer>
  );
}
