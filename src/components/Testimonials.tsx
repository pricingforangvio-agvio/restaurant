import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import { RESTAURANT_CONFIG } from '../data/restaurant';

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const reviews = RESTAURANT_CONFIG.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  const hasReviews = reviews.length > 0;
  const current = hasReviews ? reviews[activeIndex] : null;

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.testimonials-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#E9D9BE] text-[#302117] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center space-y-3">
          <div className="testimonials-reveal inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#8B281E]" />
            <span className="text-xs uppercase tracking-[0.26em] text-[#8B281E] font-medium">
              Guest Voices
            </span>
            <span className="h-px w-8 bg-[#8B281E]" />
          </div>
          <h2 className="testimonials-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#302117]">
            Words From Our Guests
          </h2>
        </div>

        {hasReviews && current ? (
          <div className="testimonials-reveal mt-12 relative bg-[#F4E8D3] border border-[#C49A54]/50 p-8 sm:p-12 shadow-[0_20px_50px_rgba(48,33,23,0.08)]">
            <Quote
              className="h-9 w-9 text-[#C49A54]/55 mb-6"
              strokeWidth={1.25}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-1 text-[#8B281E]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < current.rating
                          ? 'fill-[#C49A54] text-[#C49A54]'
                          : 'text-[#302117]/25'
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="font-editorial italic text-2xl sm:text-3xl leading-relaxed text-[#302117]">
                  “{current.review}”
                </blockquote>

                <div className="pt-4 border-t border-[#302117]/15 flex items-center gap-4">
                  {current.avatarUrl && (
                    <img
                      src={current.avatarUrl}
                      alt={current.customerName}
                      className="h-12 w-12 rounded-full object-cover border border-[#C49A54]"
                    />
                  )}
                  <div>
                    <p className="font-display text-lg font-semibold text-[#302117]">
                      {current.customerName}
                    </p>
                    {current.visitContext && (
                      <p className="text-xs uppercase tracking-[0.16em] text-[#302117]/60">
                        {current.visitContext}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {reviews.length > 1 && (
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {reviews.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      aria-label={`View review ${i + 1}`}
                      onClick={() => setActiveIndex(i)}
                      className={`h-2 transition-all duration-300 ${
                        i === activeIndex
                          ? 'w-7 bg-[#8B281E]'
                          : 'w-2 bg-[#302117]/25 hover:bg-[#302117]/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + reviews.length) % reviews.length
                      )
                    }
                    className="h-10 w-10 inline-flex items-center justify-center border border-[#C49A54]/60 text-[#302117] hover:bg-[#24170F] hover:text-[#FFF5E8] transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % reviews.length)
                    }
                    className="h-10 w-10 inline-flex items-center justify-center border border-[#C49A54]/60 text-[#302117] hover:bg-[#24170F] hover:text-[#FFF5E8] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="testimonials-reveal mt-12 bg-[#F4E8D3] border border-[#C49A54]/50 p-8 sm:p-12 text-center space-y-4 shadow-[0_20px_50px_rgba(48,33,23,0.06)]">
            <Quote
              className="h-8 w-8 text-[#C49A54] mx-auto"
              strokeWidth={1.25}
            />
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#302117]">
              “Authentic guest reviews will appear here once verified.”
            </p>
            <p className="max-w-lg mx-auto text-sm text-[#302117]/75 leading-relaxed">
              We publish only genuine dining feedback from verified guests. Add
              verified reviews in{' '}
              <code className="text-[#8B281E]">src/data/restaurant.ts</code> to
              enable the interactive guest review slider.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
