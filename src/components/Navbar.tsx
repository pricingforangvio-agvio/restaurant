import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu as MenuIcon, X, UtensilsCrossed } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import { RESTAURANT_CONFIG } from '../data/restaurant';

interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'specialities', label: 'Specialities', href: '#specialities' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.nav-brand-reveal', {
        y: -16,
        opacity: 0,
        duration: 0.7,
        clearProps: 'transform,opacity',
      })
        .from(
          '.nav-item-reveal',
          {
            y: -12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
        .from(
          '.nav-cta-reveal',
          {
            y: -12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );
    },
    { scope: headerRef }
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
        Boolean
      ) as HTMLElement[];

      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec.offsetTop <= scrollPos) {
          setActiveSection(sec.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#24170F]/95 backdrop-blur-md border-b border-[#C49A54]/25 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#1A100A]/85 via-[#1A100A]/40 to-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand Emblem + Tamil & English Names */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="nav-brand-reveal flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1 lg:flex-initial group focus:outline-none"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C49A54]/60 bg-[#1A100A]/80 text-[#C49A54] transition-transform duration-300 group-hover:scale-105">
              <UtensilsCrossed className="h-5 w-5" strokeWidth={1.5} />
              <span className="absolute inset-1 rounded-full border border-[#C49A54]/25" />
            </div>
            <div className="min-w-0">
              <p className="font-tamil text-sm sm:text-[15px] font-semibold tracking-wide text-[#FFF5E8] truncate leading-tight">
                {RESTAURANT_CONFIG.brand.tamilName}
              </p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C49A54] truncate mt-0.5">
                {RESTAURANT_CONFIG.brand.englishName}
              </p>
            </div>
          </a>

          {/* Center/Right Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-active={activeSection === link.id}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`nav-item-reveal nav-link-underline text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                  activeSection === link.id
                    ? 'text-[#C49A54] font-medium'
                    : 'text-[#FFF5E8]/85 hover:text-[#FFF5E8]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#menu');
              }}
              className="nav-cta-reveal px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#FFF5E8] border border-[#C49A54]/45 hover:border-[#C49A54] hover:bg-[#C49A54]/10 transition-all duration-300 hover:scale-[1.02]"
            >
              Explore Menu
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="nav-cta-reveal px-5 py-2 text-xs uppercase tracking-[0.16em] font-medium bg-[#8B281E] text-[#FFF5E8] border border-[#C49A54]/40 hover:bg-[#a13024] transition-all duration-300 hover:scale-[1.02]"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C49A54]/45 text-[#FFF5E8] hover:border-[#C49A54] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] lg:hidden bg-[#1A100A]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#24170F] border-l border-[#C49A54]/30 p-7 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#C49A54]/20">
                  <div>
                    <p className="font-tamil text-sm font-semibold text-[#FFF5E8]">
                      {RESTAURANT_CONFIG.brand.tamilName}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C49A54] mt-0.5">
                      {RESTAURANT_CONFIG.brand.shortEnglish}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close drawer"
                    onClick={() => setMobileOpen(false)}
                    className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-[#C49A54]/40 text-[#FFF5E8]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {NAV_LINKS.map((link, idx) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`flex items-baseline justify-between py-1.5 border-b border-[#C49A54]/10 font-display text-2xl transition-colors ${
                        activeSection === link.id
                          ? 'text-[#C49A54]'
                          : 'text-[#FFF5E8] hover:text-[#C49A54]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-sans tracking-widest text-[#C49A54]/60">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-8 space-y-3">
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#menu');
                  }}
                  className="block w-full text-center py-3 text-xs uppercase tracking-[0.2em] border border-[#C49A54]/50 text-[#FFF5E8]"
                >
                  Explore Menu
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                  className="block w-full text-center py-3 text-xs uppercase tracking-[0.2em] bg-[#8B281E] text-[#FFF5E8] font-medium"
                >
                  Order Now
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
