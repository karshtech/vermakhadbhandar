import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Home } from '../pages/Home/Home';

// Lazy-load non-home routes to trim initial bundle size and eliminate unused JS on landing page
const About = lazy(() => import('../pages/About/About').then((m) => ({ default: m.About })));
const Products = lazy(() => import('../pages/Products/Products').then((m) => ({ default: m.Products })));
const Agriculture = lazy(() => import('../pages/Agriculture/Agriculture').then((m) => ({ default: m.Agriculture })));
const WhyChooseUs = lazy(() => import('../pages/WhyChooseUs/WhyChooseUs').then((m) => ({ default: m.WhyChooseUs })));
const Visit = lazy(() => import('../pages/Visit/Visit').then((m) => ({ default: m.Visit })));
const Contact = lazy(() => import('../pages/Contact/Contact').then((m) => ({ default: m.Contact })));
const LocalRasra = lazy(() => import('../pages/LocalRasra/LocalRasra').then((m) => ({ default: m.LocalRasra })));
const NotFound = lazy(() => import('../pages/NotFound/NotFound').then((m) => ({ default: m.NotFound })));

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<PageLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<Suspense fallback={null}><About /></Suspense>} />
        <Route path="products" element={<Suspense fallback={null}><Products /></Suspense>} />
        <Route path="agriculture" element={<Suspense fallback={null}><Agriculture /></Suspense>} />
        <Route path="why-choose-us" element={<Suspense fallback={null}><WhyChooseUs /></Suspense>} />
        <Route path="visit" element={<Suspense fallback={null}><Visit /></Suspense>} />
        <Route path="contact" element={<Suspense fallback={null}><Contact /></Suspense>} />
        <Route path="fertilizer-shop-rasra" element={<Suspense fallback={null}><LocalRasra /></Suspense>} />
        {/* Friendly 404 Route */}
        <Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
      </Route>
    </Routes>
  );
};
