import { useRef } from 'react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import aboutTraditionImg from '../assets/about-tradition.jpg';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.fromTo(
        '.about-image-mask',
        { clipPath: 'inset(14% 0% 14% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-image-mask',
            start: 'top 78%',
            once: true,
          },
        }
      );

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.about-image-mask',
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      // Scroll-linked parallax for image & decorative frame + Davies-style overlap pin for #specialities (all viewports)
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (frameRef.current) {
        gsap.to(frameRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Pin #about with pinSpacing: false so #specialities glides up and overlaps over it
      gsap.to(sectionRef.current, {
        scale: 0.95,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
          scrub: true,
          anticipatePin: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F4E8D3] text-[#302117] py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Photography with Masked Reveal */}
          <div className="lg:col-span-6 relative">
            <div
              data-cursor="image"
              className="about-image-mask relative overflow-hidden border border-[#C49A54]/50 shadow-[0_24px_60px_rgba(48,33,23,0.16)]"
            >
              <img
                ref={imageRef}
                src={aboutTraditionImg}
                alt="Traditional South Indian vegetarian feast served on a fresh green banana leaf with brass vessels"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover will-change-transform"
              />
            </div>

            {/* Decorative offset gold frame */}
            <div
              ref={frameRef}
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-5 -right-5 w-44 h-44 border-r-2 border-b-2 border-[#C49A54]/60 pointer-events-none will-change-transform"
            />
          </div>

          {/* Right: Editorial Storytelling */}
          <div className="lg:col-span-6 space-y-6">
            <div className="about-reveal flex items-center gap-3">
              <span className="h-px w-10 bg-[#8B281E]" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#8B281E] font-medium">
                Our Culinary Philosophy
              </span>
            </div>

            <h2 className="about-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] text-[#302117]">
              More Than Food.{' '}
              <span className="font-editorial italic font-normal text-[#8B281E]">
                A Taste of Tradition.
              </span>
            </h2>

            <p className="about-reveal font-tamil text-base sm:text-lg text-[#302117]/80 font-medium">
              விருந்தோம்பலும் சுவையும் ஒன்றிணையும் பாரம்பரிய சைவ உணவகம்
            </p>

            <div className="about-reveal space-y-4 text-[#302117]/85 text-base sm:text-[17px] leading-relaxed">
              <p>
                At <strong className="font-semibold text-[#302117]">Hotel Sree Saravana Bhavan Classic</strong>,
                every meal honours the timeless rhythm of South Indian vegetarian
                culinary culture—where stone-ground batters ferment naturally,
                spices are roasted fresh each morning, and pure ghee enriches
                every warm plate.
              </p>
              <p>
                Guided by traditional vegetarian hospitality, we bring together
                authentic regional recipes, wholesome seasonal produce, and
                attentive dining service in a calm, welcoming setting crafted
                for families, travellers, and connoisseurs of classic South
                Indian flavours.
              </p>
            </div>

            {/* Editorial Highlights */}
            <div className="about-reveal pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#302117]/15">
              <div className="border-l-2 border-[#C49A54] pl-4">
                <h3 className="font-display text-lg font-semibold text-[#302117]">
                  Pure Vegetarian Craft
                </h3>
                <p className="text-sm text-[#302117]/75 mt-1">
                  Thoughtfully prepared vegetarian dishes rooted in South
                  Indian home and temple kitchens.
                </p>
              </div>
              <div className="border-l-2 border-[#8B281E] pl-4">
                <h3 className="font-display text-lg font-semibold text-[#302117]">
                  Warm Hospitality
                </h3>
                <p className="text-sm text-[#302117]/75 mt-1">
                  Gracious service that treats every guest with genuine warmth,
                  care, and respect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
