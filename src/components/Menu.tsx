import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/menu';

interface MenuProps {
  activeCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
}

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.18 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' as const },
  },
};

export function Menu({ activeCategory, onSelectCategory }: MenuProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('.menu-header-reveal', {
        y: 30,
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
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative bg-[#F4E8D3] text-[#302117] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="menu-header-reveal inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#8B281E]" />
            <span className="text-xs uppercase tracking-[0.26em] text-[#8B281E] font-medium">
              Pure Vegetarian Selection
            </span>
            <span className="h-px w-8 bg-[#8B281E]" />
          </div>

          <h2 className="menu-header-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#302117]">
            The Classic Menu
          </h2>

          <p className="menu-header-reveal text-sm sm:text-base text-[#302117]/75 leading-relaxed">
            Explore our authentic South Indian vegetarian offerings across
            morning tiffin, crisp dosa varieties, wholesome banana leaf meals,
            and traditional beverages.
          </p>
        </div>

        {/* Interactive Category Tabs with Animated Indicator */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="menu-header-reveal mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`relative px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors duration-300 border ${
                  isActive
                    ? 'text-[#FFF5E8] border-[#24170F]'
                    : 'bg-transparent text-[#302117]/80 border-[#C49A54]/50 hover:border-[#302117] hover:text-[#302117]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#24170F] -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid with Smooth Staggered Category Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                variants={cardVariants}
                className="group flex flex-col sm:flex-row gap-5 p-5 bg-[#FFF5E8]/65 border border-[#C49A54]/35 hover:border-[#8B281E]/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(48,33,23,0.09)]"
              >
                {/* Dish Thumbnail */}
                <div
                  data-cursor="image"
                  className="relative h-44 sm:h-32 sm:w-32 shrink-0 overflow-hidden border border-[#C49A54]/40"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  {/* Pure Veg Indicator */}
                  <span
                    title="100% Vegetarian"
                    className="absolute top-2 left-2 inline-flex items-center justify-center h-5 w-5 bg-[#FFF5E8]/95 border border-emerald-700"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
                  </span>
                </div>

                {/* Dish Details */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-tamil text-xs text-[#8B281E] font-medium">
                          {item.tamilName}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#302117] mt-0.5">
                          {item.name}
                        </h3>
                      </div>

                      <span className="shrink-0 font-editorial text-lg font-semibold text-[#8B281E]">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-[#302117]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#302117]/10 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#302117]/60">
                    <span className="inline-flex items-center gap-1.5 text-emerald-800 font-medium">
                      <Leaf className="h-3 w-3" />
                      Pure Vegetarian
                    </span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-[#E9D9BE] text-[#302117] border border-[#C49A54]/40">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Transparent Editable Menu Notice */}
        <p className="mt-10 text-center text-xs tracking-wide text-[#302117]/60">
          * Sample dishes & editable price placeholders shown. Update verified
          dishes and pricing in <code className="text-[#8B281E]">src/data/menu.ts</code>.
        </p>
      </div>
    </section>
  );
}
