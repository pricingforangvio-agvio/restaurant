import { useEffect, useState } from 'react';
import { initScrollTriggerRefresh } from './animations/gsapConfig';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SignatureDishes } from './components/SignatureDishes';
import { FoodShowcase } from './components/FoodShowcase';
import { Menu } from './components/Menu';
import { Features } from './components/Features';
import { RestaurantExperience } from './components/RestaurantExperience';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import type { MenuCategory } from './data/menu';

export function App() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>('Breakfast');

  useEffect(() => {
    return initScrollTriggerRefresh();
  }, []);

  const handleExploreCategory = (category: MenuCategory) => {
    setActiveCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#24170F] text-[#FFF5E8] relative">
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <SignatureDishes onExploreCategory={handleExploreCategory} />
        <FoodShowcase />
        <Menu
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <Features />
        <RestaurantExperience />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
