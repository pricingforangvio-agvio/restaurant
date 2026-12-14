import { useRef } from 'react';
import { Flame, HeartHandshake, Leaf, Wheat } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';

const PILLARS = [
  {
    number: '01',
    title: 'Authentic South Indian Flavours',
    tamil: 'பாரம்பரிய தென்னிந்திய சுவை',
    description:
      'Time-honoured regional recipes balanced with freshly roasted spices, curry leaves, and traditional tempering.',
    icon: Flame,
  },
  {
    number: '02',
    title: '100% Vegetarian Food',
    tamil: 'முழுமையான சைவ உணவு',
    description:
      'A dedicated pure vegetarian kitchen preparing wholesome tiffin, festive banana leaf meals, and evening snacks.',
    icon: Leaf,
  },
  {
    number: '03',
    title: 'Quality Ingredients',
    tamil: 'தரமான மூலப்பொருட்கள்',
    description:
      'Carefully sourced rice, lentils, cold-pressed oils, fresh coconut, and aromatic cow ghee in every preparation.',
    icon: Wheat,
  },
  {
    number: '04',
    title: 'Warm Hospitality',
    tamil: 'அன்பான விருந்தோம்பல்',
    description:
      'Attentive, gracious service rooted in the South Indian ethos of welcoming every guest like family.',
    icon: HeartHandshake,
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.features-intro', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.features-gold-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.pillar-item', {
        y: 34,
        scale: 0.97,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.pillars-grid',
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
      className="relative bg-[#24170F] text-[#FFF5E8] py-20 lg:py-28 border-t border-b border-[#C49A54]/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="features-intro flex items-center gap-3">
              <span className="h-px w-8 bg-[#C49A54]" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#C49A54]">
                Why Dine With Us
              </span>
            </div>
            <h2 className="features-intro font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#FFF5E8]">
              Rooted in{' '}
              <span className="font-editorial italic font-normal text-[#DFBD7E]">
                Purity & Care
              </span>
            </h2>
            <div className="features-gold-line w-20 h-px bg-[#C49A54]" />
            <p className="features-intro text-sm sm:text-base text-[#FFF5E8]/70 leading-relaxed">
              Every detail—from morning filter coffee decoction to crisp evening
              dosas—reflects quiet dedication to craft and guest comfort.
            </p>
          </div>

          {/* Right 4 Editorial Pillars */}
          <div className="pillars-grid lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="pillar-item group relative p-7 bg-[#1A100A] border border-[#C49A54]/25 hover:border-[#C49A54]/75 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C49A54]/45 text-[#C49A54] group-hover:bg-[#C49A54] group-hover:text-[#1A100A] transition-all duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-editorial text-2xl italic text-[#C49A54]/45">
                      {pillar.number}
                    </span>
                  </div>

                  <p className="mt-5 font-tamil text-xs text-[#C49A54]">
                    {pillar.tamil}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#FFF5E8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#FFF5E8]/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
