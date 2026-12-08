import { Suspense, lazy } from 'react';
import Nav from '../components/Nav';
import Hero from '../components/hero/Hero';
import ShelfPlank from '../components/ui/ShelfPlank';
import { useLampState } from '../hooks/useLampState';
import '../styles/pages/LandingPage.css';

const CollectionsSection = lazy(() =>
  import('../components/collections/CollectionsSection')
);
const VaultSection = lazy(() =>
  import('../components/vault/VaultSection')
);
const HowItWorksSection = lazy(() =>
  import('../components/how-it-works/HowItWorksSection')
);
const FeaturedSection = lazy(() =>
  import('../components/featured/FeaturedSection')
);
const ProofSection = lazy(() =>
  import('../components/proof/ProofSection')
);
const CtaSection = lazy(() =>
  import('../components/cta/CtaSection')
);
const FaqSection = lazy(() =>
  import('../components/faq/FaqSection')
);
const Footer = lazy(() =>
  import('../components/footer/Footer')
);

/**
 * Main HistoryLab landing page.
 * Keeps the hero and overlaid nav eager for instant first paint, while locking
 * scrolling and marking everything after the hero inert until the lamp is lit.
 */
export default function LandingPage() {
  const lampState = useLampState();

  return (
    <div id="top" className="landing-page">
      <Nav
        isDark={lampState.isDark}
        shouldAnimateEntrance={lampState.shouldAnimateEntrance}
      />

      <main>
        <Hero
          lampStatus={lampState.lampStatus}
          isDark={lampState.isDark}
          shouldAnimateEntrance={lampState.shouldAnimateEntrance}
          isSwingingPendulum={lampState.isSwingingPendulum}
          isWiggling={lampState.isWiggling}
          isFlickering={lampState.isFlickering}
          turnOn={lampState.turnOn}
          startDragging={lampState.startDragging}
          cancelDragging={lampState.cancelDragging}
        />

        {/*
         * Everything below the hero stays inert while the room is dark so keyboard
         * and screen-reader users remain in the hero until the lamp is lit.
         */}
        <div
          className="landing-page__after-hero"
          inert={lampState.isDark ? true : undefined}
        >
          <ShelfPlank />
          <Suspense fallback={null}>
            <CollectionsSection />
            <VaultSection />
            <HowItWorksSection />
            <FeaturedSection />
            <ProofSection />
            <CtaSection />
            <FaqSection />
          </Suspense>
        </div>
      </main>

      <div
        className="landing-page__footer-wrap"
        inert={lampState.isDark ? true : undefined}
      >
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}
