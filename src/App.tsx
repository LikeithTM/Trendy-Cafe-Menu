import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { OrderSlipProvider } from './context/OrderSlipContext';
import { Navbar } from './components/Navbar';
import { HeroPortalStage } from './components/HeroPortalStage';
import { CurtainShowcase } from './components/CurtainShowcase';
import { HorizontalMoodReel } from './components/HorizontalMoodReel';
import { MenuExplorer } from './components/MenuExplorer';
import { VisitUsSection } from './components/VisitUsSection';
import { Footer } from './components/Footer';
import { OrderSlipDrawer } from './components/OrderSlipDrawer';
import { CategoryId } from './data/menuData';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Ensure accurate pin start/end markers once fonts finish loading
    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      active = false;
      window.removeEventListener('load', handleLoad);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(sectionId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToCategory = useCallback(
    (categoryId: CategoryId) => {
      setActiveCategory(categoryId);
      window.setTimeout(() => {
        scrollToSection('menu');
        ScrollTrigger.refresh();
      }, 60);
    },
    [scrollToSection]
  );

  return (
    <OrderSlipProvider>
      <div id="top" className="min-h-screen bg-charcoal text-parchment">
        <Navbar onNavigate={scrollToSection} />

        <main>
          <HeroPortalStage onJumpToCategory={handleJumpToCategory} />
          <CurtainShowcase onJumpToCategory={handleJumpToCategory} />
          <HorizontalMoodReel />
          <MenuExplorer
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <VisitUsSection />
        </main>

        <Footer onNavigate={scrollToSection} />
        <OrderSlipDrawer />
      </div>
    </OrderSlipProvider>
  );
}

export default App;
