import React, { useEffect, Suspense, lazy } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Navbar } from './Navbar';
import { useSmoothScroll, getLenis } from '../../hooks/useSmoothScroll';

const Footer = lazy(() => import('./Footer').then((m) => ({ default: m.Footer })));
const FloatingActions = lazy(() => import('../common/FloatingActions').then((m) => ({ default: m.FloatingActions })));
const CustomCursor = lazy(() => import('../common/CustomCursor').then((m) => ({ default: m.CustomCursor })));

export const PageLayout: React.FC = () => {
  useSmoothScroll();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const isFirstMountRef = React.useRef(true);

  // Scroll to top and refresh ScrollTrigger instances smoothly on route change
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    // Toggle immediate LCP background on route changes
    const lcpBg = document.getElementById('hero-lcp-container');
    if (lcpBg) {
      lcpBg.style.display = location.pathname === '/' ? 'block' : 'none';
    }

    // Allow React DOM layout to settle before recalculating scroll trigger thresholds on navigation
    const timer = setTimeout(async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <div
      className={`min-h-screen flex flex-col text-[#14251A] selection:bg-[#83B83D] selection:text-white font-sans antialiased overflow-x-hidden ${
        isHome ? 'bg-transparent' : 'bg-[#F7F6EF]'
      }`}
    >
      {/* Precision spring custom cursor (desktop only, bypassed on mobile touch) */}
      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>

      {/* Global Scroll Progress Bar - Compositor-only scaleX transform with zero React re-renders */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-[#83B83D] via-[#B5D957] to-[#E8B94F] z-50 pointer-events-none"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Shared Navigation */}
      <Navbar />

      {/* Page Content with AnimatePresence */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </main>

      {/* Shared Footer */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* Quick Action Floating Controls */}
      <Suspense fallback={null}>
        <FloatingActions />
      </Suspense>
    </div>
  );
};
