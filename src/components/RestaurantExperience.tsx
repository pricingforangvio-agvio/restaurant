import { useRef } from 'react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import aboutTraditionImg from '../assets/about-tradition.jpg';
import experienceKitchenImg from '../assets/experience-kitchen.jpg';
import dishIdliImg from '../assets/dish-idli.jpg';

export function RestaurantExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImgRef = useRef<HTMLImageElement>(null);
  const rightTopImgRef = useRef<HTMLImageElement>(null);
  const rightBottomImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.exp-text-reveal', {
        y: 30,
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
        '.exp-image-mask',
        { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.05,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: '.exp-collage',
            start: 'top 78%',
            once: true,
          },
        }
      );

      // Asymmetric parallax speeds (all viewports)
      if (leftImgRef.current) {
        gsap.to(leftImgRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-collage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (rightTopImgRef.current) {
        gsap.to(rightTopImgRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-collage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (rightBottomImgRef.current) {
        gsap.to(rightBottomImgRef.current, {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-collage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F4E8D3] text-[#302117] py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl space-y-4">
          <div className="exp-text-reveal flex items-center gap-3">
            <span className="h-px w-8 bg-[#8B281E]" />
            <span className="text-xs uppercase tracking-[0.26em] text-[#8B281E] font-medium">
              The Dining Experience
            </span>
          </div>
          <h2 className="exp-text-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[#302117]">
            A Warm Rhythm of{' '}
            <span className="font-editorial italic font-normal text-[#8B281E]">
              Traditional Serving
            </span>
          </h2>
          <p className="exp-text-reveal text-base text-[#302117]/80 leading-relaxed">
            From the gentle hiss of a seasoned cast-iron tawa to the timeless
            grace of banana leaf and hammered brass service, every moment at
            our table is crafted for unhurried enjoyment.
          </p>
        </div>

        {/* Asymmetrical Editorial Collage */}
        <div className="exp-collage mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Large Left Feature */}
          <div
            data-cursor="image"
            className="exp-image-mask lg:col-span-7 relative overflow-hidden border border-[#C49A54]/50 group"
          >
            <img
              ref={leftImgRef}
              src={aboutTraditionImg}
              alt="Traditional South Indian banana leaf serving with brass vessels"
              loading="lazy"
              className="h-[112%] min-h-[340px] lg:min-h-[500px] w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24170F]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#FFF5E8]">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#DFBD7E]">
                Traditional Serving
              </p>
              <p className="font-display text-xl sm:text-2xl mt-1">
                Fresh Banana Leaf & Hammered Brass Hospitality
              </p>
            </div>
          </div>

          {/* Right Stacked Pair */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
            <div
              data-cursor="image"
              className="exp-image-mask relative flex-1 overflow-hidden border border-[#C49A54]/50 group"
            >
              <img
                ref={rightTopImgRef}
                src={experienceKitchenImg}
                alt="Traditional dosa preparation on a seasoned cast-iron tawa"
                loading="lazy"
                className="h-[115%] min-h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24170F]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FFF5E8]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFBD7E]">
                  Live Culinary Craft
                </p>
                <p className="font-display text-lg mt-0.5">
                  Prepared Fresh to Order
                </p>
              </div>
            </div>

            <div
              data-cursor="image"
              className="exp-image-mask relative flex-1 overflow-hidden border border-[#C49A54]/50 group"
            >
              <img
                ref={rightBottomImgRef}
                src={dishIdliImg}
                alt="Freshly steamed South Indian idli platter with chutneys and sambar"
                loading="lazy"
                className="h-[112%] min-h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24170F]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FFF5E8]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFBD7E]">
                  Morning Tiffin
                </p>
                <p className="font-display text-lg mt-0.5">
                  Wholesome Family Dining
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
