import { Suspense } from 'react';
import Nav from '../components/Nav';
import Hero from '../components/hero/Hero';
import { useLampState } from '../hooks/useLampState';
import '../styles/pages/LandingPage.css';

/**
 * Main HistoryLab landing page.
 * Keeps the hero and overlaid nav eager for instant first paint, while locking
 * scrolling and marking everything after the hero inert until the lamp is lit.
 */
export default function LandingPage() {
  const lampState = useLampState();

  return (
    <div className="landing-page">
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
         * Future below-the-fold sections mount here via React.lazy inside Suspense.
         */}
        <div
          className="landing-page__after-hero"
          inert={lampState.isDark ? true : undefined}
        >
          <Suspense fallback={null} />
        </div>
      </main>
    </div>
  );
}
