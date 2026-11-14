import { LazyMotion, MotionConfig } from 'framer-motion';
import SmoothScroll from './providers/SmoothScroll';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Focus from './sections/Focus';
import Skills from './sections/Skills';
import Proof from './sections/Proof';
import Capstone from './sections/Capstone';
import Contact from './sections/Contact';
import Footer from './components/layout/Footer';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

/** Composition only — every section lives in its own file under src/sections. */
export default function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <main>
            <Hero />
            <Intro />
            <Focus />
            <Skills />
            <Proof />
            <Capstone />
            <Contact />
          </main>
          <Footer />
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  );
}
