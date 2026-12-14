import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import { SIGNATURE_DISHES, type MenuCategory } from '../data/menu';

interface SignatureDishesProps {
  onExploreCategory: (category: MenuCategory) => void;
}

export function SignatureDishes({ onExploreCategory }: SignatureDishesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingWords = 'Our Signature Flavours'.split(' ');

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      // Foodify tz-sub-anim: subtitle upward fade-slide
      gsap.from('.sig-sub-anim', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Foodify tz-itm-anim: staggered heading word reveal
      gsap.from('.sig-title-word', {
        y: 42,
        opacity: 0,
        rotateX: -28,
        transformOrigin: 'top center',
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Supporting description reveal
      gsap.from('.sig-desc-anim', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Foodify wow fadeInUp: alternating staggered card entrances (.3s / .5s cadence)
      const cards = gsap.utils.toArray<HTMLElement>('.sig-card', sectionRef.current);
      cards.forEach((card, idx) => {
        const delay = idx % 2 === 0 ? 0.12 : 0.28;
        gsap.from(card, {
          y: 52,
          opacity: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });

        const img = card.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.1 },
            {
              scale: 1,
              duration: 1.1,
              delay,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="specialities"
      ref={sectionRef}
      className="relative z-20 bg-[#24170F] text-[#FFF5E8] py-20 lg:py-28 overflow-hidden rounded-t-[28px] lg:rounded-t-[44px] border-t border-[#C49A54]/35 shadow-[0_-28px_80px_rgba(0,0,0,0.55)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C49A54]/20">
          <div className="space-y-3">
            <div className="sig-sub-anim flex items-center gap-3">
              <span className="h-px w-8 bg-[#C49A54]" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#C49A54]">
                Curated South Indian Classics
              </span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF5E8]"
              style={{ perspective: '600px' }}
            >
              {headingWords.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.24em] last:mr-0">
                  <span className="sig-title-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <p className="sig-desc-anim max-w-md text-sm sm:text-base text-[#FFF5E8]/70 leading-relaxed">
            Time-honoured breakfast tiffin, crisp ghee roasts, banana leaf
            meals, and freshly brewed filter coffee—prepared to order.
          </p>
        </div>

        {/* Staggered Asymmetric Showcase Grid */}
        <div className="sig-grid mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {SIGNATURE_DISHES.map((dish, idx) => {
            const staggerOffset =
              idx % 3 === 1
                ? 'lg:translate-y-8'
                : idx % 3 === 2
                ? 'lg:translate-y-4'
                : '';

            return (
              <article
                key={dish.id}
                className={`sig-card group relative flex flex-col bg-[#1A100A] border border-[#C49A54]/20 hover:border-[#C49A54] transition-all duration-500 hover:-translate-y-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.4)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] ${staggerOffset}`}
              >
                {/* Dish Image */}
                <div
                  data-cursor="image"
                  className="relative overflow-hidden aspect-[4/3]"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A100A] via-transparent to-transparent opacity-80" />

                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#24170F]/85 backdrop-blur-sm border border-[#C49A54]/40 text-[10px] uppercase tracking-[0.2em] text-[#DFBD7E]">
                    {dish.tag}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="font-tamil text-sm text-[#C49A54]">
                      {dish.tamilName}
                    </p>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#FFF5E8] group-hover:text-[#DFBD7E] transition-colors">
                        {dish.name}
                      </h3>
                      {dish.price && (
                        <span className="text-xs uppercase tracking-[0.14em] text-[#C49A54]/85 shrink-0">
                          {dish.price}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-[#FFF5E8]/72 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C49A54]/15 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#FFF5E8]/50">
                      {dish.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onExploreCategory(dish.category)}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C49A54] hover:text-[#FFF5E8] transition-colors"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
