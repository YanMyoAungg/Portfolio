import { useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import TechStack from './components/sections/TechStack';
import AvailabilityCTA from './components/sections/AvailabilityCTA';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import AllProjects from './components/sections/AllProjects';
import { useScrollReveal } from './hooks/useScrollReveal';

function ScrollRevealWrapper({ children }: { children: React.ReactNode }) {
  const ref = useScrollReveal();
  return <div ref={ref}>{children}</div>;
}

export default function App() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const target = document.getElementById(hash.slice(1));
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView());
    }
  }, []);

  if (window.location.pathname === '/projects') {
    return <AllProjects />;
  }

  return (
    <div className="paper-texture min-h-screen">
      <Header />

      <main>
        <ScrollRevealWrapper>
          <Hero />
        </ScrollRevealWrapper>

        <ScrollRevealWrapper>
          <TechStack />
        </ScrollRevealWrapper>

        <AvailabilityCTA />

        <ScrollRevealWrapper>
          <About />
        </ScrollRevealWrapper>

        <ScrollRevealWrapper>
          <Experience />
        </ScrollRevealWrapper>

        <ScrollRevealWrapper>
          <Projects />
        </ScrollRevealWrapper>

        <ScrollRevealWrapper>
          <Contact />
        </ScrollRevealWrapper>
      </main>

      <Footer />
    </div>
  );
}
