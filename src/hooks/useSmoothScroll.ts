import { useEffect } from 'react';
import type Lenis from 'lenis';

let globalLenis: Lenis | null = null;

/**
 * Access the shared global Lenis instance anywhere in the application.
 * Enables buttery smooth programmatic scrolling from navigation, CTAs, and story cards.
 */
export function getLenis(): Lenis | null {
  return globalLenis;
}

/**
 * Master Smooth Scroll & GSAP ScrollTrigger Synchronization Hook.
 * Automatically delegates to native hardware-accelerated compositor scrolling
 * on touch devices and reduced motion to achieve 0 ms TBT and maximum responsiveness.
 * Dynamically loads Lenis and GSAP only when desktop smooth scrolling is actually active.
 */
export function useSmoothScroll() {
  useEffect(() => {
    // Respect user's reduced motion preferences
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Touch devices & mobile screens feature native 120Hz compositor scrolling; bypass JS touch interception
    const isTouch =
      window.innerWidth < 1024 ||
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window;
    if (isTouch) {
      return;
    }

    if (globalLenis) return; // Prevent duplicate instances

    let isDisposed = false;
    let tickerCallback: ((time: number) => void) | null = null;
    let loadedGsap: any = null;
    let loadedLenis: Lenis | null = null;

    Promise.all([
      import('lenis'),
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([{ default: LenisClass }, { gsap }, { ScrollTrigger }]) => {
      if (isDisposed) return;

      gsap.registerPlugin(ScrollTrigger);
      loadedGsap = gsap;

      const lenis = new LenisClass({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential deceleration
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.0,
      });

      globalLenis = lenis;
      loadedLenis = lenis;

      // Synchronize Lenis scroll position with GSAP ScrollTrigger on scroll update
      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });

      tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(500, 33);
    });

    return () => {
      isDisposed = true;
      if (tickerCallback && loadedGsap) {
        loadedGsap.ticker.remove(tickerCallback);
      }
      if (loadedLenis) {
        loadedLenis.destroy();
        globalLenis = null;
      }
    };
  }, []);
}
