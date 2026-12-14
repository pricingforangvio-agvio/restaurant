import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import heroDosaImg from '../assets/hero-dosa.jpg';
import { RESTAURANT_CONFIG } from '../data/restaurant';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const dosaFloatRef = useRef<HTMLDivElement>(null);
  const dosaParallaxRef = useRef<HTMLDivElement>(null);
  const ringOuterRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const spotlightTopRef = useRef<HTMLDivElement>(null);
  const spotlightBottomRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [enable3D] = useState(
    () => typeof window !== 'undefined' && !isReducedMotion() && window.innerWidth >= 768
  );

  const headingWords = RESTAURANT_CONFIG.brand.heroHeading.split(' ');

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      // Cinematic entrance timeline (runs on all viewports)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-badge', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        clearProps: 'transform,opacity',
      })
        .from(
          '.hero-word',
          {
            y: 38,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.78,
            stagger: 0.08,
            clearProps: 'transform,opacity,filter',
          },
          '-=0.35'
        )
        .from(
          '.hero-tamil',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.hero-gold-line',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.75,
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .from(
          '.hero-desc',
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.hero-cta-item',
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
        .from(
          '.hero-pillar',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '.hero-visual-entrance',
          {
            x: 50,
            scale: 0.88,
            opacity: 0,
            duration: 1.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.25
        );

      // Continuous subtle floating & slow rotation on the Hero Masala Dosa plate
      if (dosaFloatRef.current) {
        gsap.to(dosaFloatRef.current, {
          y: -12,
          rotation: 1.4,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (ringOuterRef.current) {
        gsap.to(ringOuterRef.current, {
          rotation: 360,
          duration: 75,
          repeat: -1,
          ease: 'none',
        });
      }

      if (ringInnerRef.current) {
        gsap.to(ringInnerRef.current, {
          rotation: -360,
          duration: 55,
          repeat: -1,
          ease: 'none',
        });
      }

      // Scroll-linked spotlight & Xpovio-style hero image zoom-on-scroll (all viewports)
      const zoomTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'center center',
          end: '+=100%',
          scrub: true,
          pin: false,
        },
      });

      zoomTl.to('.hero-visual-zoom', {
        opacity: 0,
        scale: 2,
        y: '100%',
        zIndex: -1,
        ease: 'none',
      });

      if (spotlightTopRef.current) {
        gsap.to(spotlightTopRef.current, {
          yPercent: 28,
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (spotlightBottomRef.current) {
        gsap.to(spotlightBottomRef.current, {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  // 60fps zero-re-render mouse parallax for desktop
  useEffect(() => {
    if (isReducedMotion() || window.innerWidth < 1024) return;
    const section = sectionRef.current;
    const dosa = dosaParallaxRef.current;
    const caption = captionRef.current;
    if (!section || !dosa || !caption) return;

    const xDosa = gsap.quickTo(dosa, 'x', { duration: 0.55, ease: 'power3.out' });
    const yDosa = gsap.quickTo(dosa, 'y', { duration: 0.55, ease: 'power3.out' });
    const rotYDosa = gsap.quickTo(dosa, 'rotationY', { duration: 0.55, ease: 'power3.out' });
    const rotXDosa = gsap.quickTo(dosa, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const xCap = gsap.quickTo(caption, 'x', { duration: 0.65, ease: 'power3.out' });
    const yCap = gsap.quickTo(caption, 'y', { duration: 0.65, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseRef.current = { x, y };

      xDosa(x * 16);
      yDosa(y * 14);
      rotYDosa(x * 7);
      rotXDosa(y * -7);
      xCap(x * 22);
      yCap(y * 12);
    };

    const onLeave = () => {
      mouseRef.current = { x: 0, y: 0 };
      xDosa(0);
      yDosa(0);
      rotYDosa(0);
      rotXDosa(0);
      xCap(0);
      yCap(0);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    section.addEventListener('mouseleave', onLeave);

    return () => {
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#24170F] bg-temple-lattice pt-28 pb-16 lg:pt-32 lg:pb-24 flex items-center"
    >
      {/* Warm cinematic spotlight backdrops */}
      <div
        ref={spotlightTopRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[8%] h-[520px] w-[520px] rounded-full bg-[#C49A54]/14 blur-[130px]"
      />
      <div
        ref={spotlightBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#8B281E]/22 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="hero-badge inline-flex items-center px-3.5 py-1.5 border border-[#C49A54]/35 bg-[#1A100A]/70 text-[#C49A54] text-[11px] uppercase tracking-[0.26em]">
              <span>{RESTAURANT_CONFIG.brand.heroTagline}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold leading-[1.06] tracking-tight text-[#FFF5E8]">
              {headingWords.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.26em] last:mr-0">
                  <span className="hero-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-tamil font-tamil text-lg sm:text-xl lg:text-2xl font-medium text-[#DFBD7E] leading-relaxed">
              {RESTAURANT_CONFIG.brand.taglineTamil}
            </p>

            <div className="hero-gold-line w-24 h-px bg-gradient-to-r from-[#C49A54] to-transparent" />

            <p className="hero-desc max-w-xl text-base sm:text-lg text-[#FFF5E8]/80 leading-relaxed font-light">
              {RESTAURANT_CONFIG.brand.heroDescription}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#menu')}
                className="hero-cta-item group inline-flex items-center gap-3 px-7 py-3.5 bg-[#8B281E] hover:bg-[#a13024] text-[#FFF5E8] text-xs uppercase tracking-[0.2em] font-medium border border-[#C49A54]/45 transition-all duration-300 hover:scale-[1.03] shadow-[0_14px_35px_rgba(139,40,30,0.4)]"
              >
                <span>Explore Our Menu</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="hero-cta-item inline-flex items-center gap-3 px-7 py-3.5 bg-transparent hover:bg-[#C49A54]/10 text-[#FFF5E8] text-xs uppercase tracking-[0.2em] border border-[#C49A54]/50 hover:border-[#C49A54] transition-all duration-300 hover:scale-[1.03]"
              >
                <span>Discover Our Story</span>
              </button>
            </div>

            {/* Subtle Culinary Pillars */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#C49A54]/20 max-w-lg">
              <div className="hero-pillar">
                <p className="font-editorial italic text-lg text-[#C49A54]">
                  100% Pure
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#FFF5E8]/65 mt-0.5">
                  Vegetarian
                </p>
              </div>
              <div className="hero-pillar">
                <p className="font-editorial italic text-lg text-[#C49A54]">
                  Freshly Ground
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#FFF5E8]/65 mt-0.5">
                  Chutneys & Spices
                </p>
              </div>
              <div className="hero-pillar">
                <p className="font-editorial italic text-lg text-[#C49A54]">
                  Brass & Leaf
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#FFF5E8]/65 mt-0.5">
                  Hospitality
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Mouse-Parallax Hero Masala Dosa Composition */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="hero-visual-zoom w-full max-w-[560px] will-change-transform">
              <div className="hero-visual-entrance relative w-full aspect-square flex items-center justify-center">
              {/* Ambient 3D Three.js floating curry leaves & gold spice dust */}
              {enable3D && (
                <div
                  aria-hidden="true"
                  className="absolute -inset-8 z-20 pointer-events-none"
                >
                  <Suspense fallback={null}>
                    <HeroScene3D mouseRef={mouseRef} />
                  </Suspense>
                </div>
              )}

              {/* Ornamental antique gold halo rings */}
              <div
                ref={ringOuterRef}
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-[#C49A54]/25 will-change-transform"
              />
              <div
                ref={ringInnerRef}
                aria-hidden="true"
                className="absolute inset-10 rounded-full border border-dashed border-[#C49A54]/25 will-change-transform"
              />

              {/* Floating + Mouse-Parallax Photorealistic Dosa Plate */}
              <div
                ref={dosaParallaxRef}
                data-cursor="image"
                className="relative z-10 w-[88%] h-[88%] will-change-transform"
                style={{ transformStyle: 'preserve-3d', perspective: '1100px' }}
              >
                <div
                  ref={dosaFloatRef}
                  className="h-full w-full rounded-full overflow-hidden border-2 border-[#C49A54]/55 shadow-[0_35px_90px_rgba(0,0,0,0.75)] will-change-transform"
                >
                  <img
                    src={heroDosaImg}
                    alt="Golden crispy South Indian Masala Dosa served with coconut chutney, spiced red chutney, and steaming sambar on a traditional brass plate"
                    className="h-full w-full object-cover scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A100A]/55 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating Editorial Caption Pill */}
              <div
                ref={captionRef}
                className="absolute -bottom-2 left-4 sm:left-8 z-30 bg-[#1A100A]/92 backdrop-blur-md border border-[#C49A54]/45 px-5 py-3 shadow-2xl will-change-transform"
              >
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C49A54]">
                  Signature Craft
                </p>
                <p className="font-display text-sm sm:text-base text-[#FFF5E8] mt-0.5">
                  Golden Ghee Masala Dosa & Brass Katori Sambar
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
