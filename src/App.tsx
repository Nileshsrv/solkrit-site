import { useEffect } from 'react';
import { Background } from './components/Background';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { whenIdle } from './lib/idle';
import { About } from './sections/About';
import { Capabilities } from './sections/Capabilities';
import { Contact } from './sections/Contact';
import { FaqSection } from './sections/FaqSection';
import { Founder } from './sections/Founder';
import { Medios } from './sections/Medios';
import { Numbers } from './sections/Numbers';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { Work } from './sections/Work';

/** Loads GSAP after first paint, and never when reduced motion is requested. */
function useDeferredMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() => {
      void import('./lib/motion').then(({ initMotion }) => {
        if (!cancelled) cleanup = initMotion();
      });
    }, 600);
    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, []);
}

export function App() {
  useDeferredMotion();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Background />
      <div id="top" />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Numbers />
        <About />
        <Services />
        <Capabilities />
        <Work />
        <Founder />
        <Process />
        <Medios />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
