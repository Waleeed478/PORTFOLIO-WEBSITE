import SmoothScroll from './providers/SmoothScroll';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Process from './sections/Process';
import Focus from './sections/Focus';
import Skills from './sections/Skills';
import Proof from './sections/Proof';
import Contact from './sections/Contact';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

/** Composition only — every section lives in its own file under src/sections. */
export default function App() {
  return (
    <SmoothScroll>
      <Header />
      <main id="main" tabIndex={-1} className="isolate overflow-x-clip outline-none">
        <Hero />
        <Intro />
        <Focus />
        <Process />
        <Skills />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
