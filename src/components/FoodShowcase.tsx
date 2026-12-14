import { Suspense, lazy, useRef, useState } from 'react';
import { Rotate3d } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import experienceKitchenImg from '../assets/experience-kitchen.jpg';

const BrassCoffee3D = lazy(() => import('./BrassCoffee3D'));

export function FoodShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [show3DBrass, setShow3DBrass] = useState(false);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.showcase-reveal', {
        y: 32,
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

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08, yPercent: 0 },
          {
            scale: 1,
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#E9D9BE] text-[#302117] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* Left: Full-bleed Parallax Culinary Visual / Interactive 3D Brass Davara */}
        <div
          data-cursor="image"
          className="lg:col-span-6 relative min-h-[420px] lg:min-h-[640px] bg-[#1A100A] overflow-hidden"
        >
          {!show3DBrass ? (
            <>
              <img
                ref={imageRef}
                src={experienceKitchenImg}
                alt="Golden crispy ghee dosa sizzling on a seasoned cast-iron tawa"
                loading="lazy"
                className="h-[118%] w-full object-cover will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A100A]/30 via-transparent to-[#1A100A]/25" />
            </>
          ) : (
            <div className="relative h-full w-full min-h-[420px] bg-gradient-to-b from-[#24170F] to-[#1A100A] flex flex-col items-center justify-center">
              <Suspense
                fallback={
                  <div className="text-xs uppercase tracking-[0.2em] text-[#C49A54]">
                    Loading 3D Brass Davara...
                  </div>
                }
              >
                <BrassCoffee3D />
              </Suspense>
              <p className="pointer-events-none absolute bottom-16 text-[11px] uppercase tracking-[0.22em] text-[#DFBD7E]/80">
                Drag to rotate 3D Brass Davara & Tumbler
              </p>
            </div>
          )}

          {/* Toggle between Photography & Interactive 3D Brass Tumbler */}
          <button
            type="button"
            onClick={() => setShow3DBrass((prev) => !prev)}
            className="absolute bottom-5 left-5 z-20 inline-flex items-center gap-2 px-4 py-2.5 bg-[#24170F]/90 backdrop-blur-md border border-[#C49A54]/60 text-[#FFF5E8] text-xs uppercase tracking-[0.18em] hover:border-[#C49A54] transition-all duration-300 hover:scale-[1.02]"
          >
            <Rotate3d className="h-4 w-4 text-[#C49A54]" />
            <span>
              {show3DBrass ? 'View Culinary Photo' : 'Interactive 3D Brass Davara'}
            </span>
          </button>
        </div>

        {/* Right: Editorial Split-Screen Storytelling */}
        <div className="lg:col-span-6 flex items-center px-6 py-16 sm:px-12 lg:px-16 xl:px-20">
          <div className="max-w-xl space-y-6">
            <div className="showcase-reveal inline-flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#8B281E] font-medium">
              <span className="h-px w-8 bg-[#8B281E]" />
              <span>Crafted Fresh Daily</span>
            </div>

            <h2 className="showcase-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] text-[#302117]">
              Fresh Ingredients.{' '}
              <span className="font-editorial italic font-normal text-[#8B281E]">
                Authentic Flavours.
              </span>
            </h2>

            <div className="showcase-reveal w-20 h-px bg-[#C49A54]" />

            <p className="showcase-reveal text-base sm:text-lg text-[#302117]/85 leading-relaxed">
              From hand-picked curry leaves and whole roasted spices to
              stone-ground batters and freshly grated coconut, every element on
              your plate begins with uncompromised ingredient integrity.
            </p>

            <div className="showcase-reveal grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 bg-[#F4E8D3] border border-[#C49A54]/40 hover:border-[#C49A54] transition-colors">
                <p className="font-display text-xl font-semibold text-[#302117]">
                  Stone-Ground Batters
                </p>
                <p className="mt-1.5 text-sm text-[#302117]/75">
                  Naturally fermented idli and dosa batters for delicate
                  softness and crisp golden lace.
                </p>
              </div>
              <div className="p-5 bg-[#F4E8D3] border border-[#C49A54]/40 hover:border-[#C49A54] transition-colors">
                <p className="font-display text-xl font-semibold text-[#302117]">
                  Pure Ghee & Brass
                </p>
                <p className="mt-1.5 text-sm text-[#302117]/75">
                  Aromatic cow ghee roasts and traditional brass filter coffee
                  poured fresh at your table.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
