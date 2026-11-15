import React, { Suspense, lazy } from 'react';
import { HeroSection } from '../../components/HeroSection';
import { DeferredContent } from '../../components/common/DeferredContent';
import { PageTransition } from '../../components/common/PageTransition';
import { ROUTE_SEO } from '../../config/seo';
import { useLanguage } from '../../i18n/LanguageProvider';

// Lazy-load all below-the-fold content to cut initial landing page JavaScript bundle by 100+ KB
const HomeBelowTheFold = lazy(() =>
  import('./HomeBelowTheFold').then((m) => ({ default: m.HomeBelowTheFold }))
);

export const Home: React.FC = () => {
  const { language } = useLanguage();
  const isHindi = language === 'hi';
  const homeSeo = ROUTE_SEO['/'];

  return (
    <PageTransition
      seo={{
        title: isHindi ? homeSeo.titleHi : homeSeo.titleEn,
        description: isHindi ? homeSeo.descHi : homeSeo.descEn,
        keywords: isHindi ? homeSeo.keywordsHi : homeSeo.keywordsEn,
        canonicalPath: '/',
        ogImage: '/images/social/og-home.jpg',
      }}
    >
      {/* 3D Cinematic Agricultural Hero Section (Always mounted immediately for instant LCP) */}
      <HeroSection />

      {/* Pinned Cinematic Storytelling & Below-the-Fold Sections (Deferred until user interaction or idle settlement) */}
      <DeferredContent fallback={<div className="min-h-[500px]" aria-hidden="true" />}>
        <Suspense fallback={<div className="min-h-[500px]" aria-hidden="true" />}>
          <HomeBelowTheFold />
        </Suspense>
      </DeferredContent>
    </PageTransition>
  );
};
