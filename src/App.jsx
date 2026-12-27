import Background from './components/Background.jsx';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Projects from './components/Projects.jsx';
import { Certifications, Skills, Extras, Footer } from './components/Sections.jsx';
import useAnimations from './hooks/useAnimations.js';

export default function App() {
  useAnimations();
  return (
    <>
      <Background />
      <TopBar />
      <div className="wrap">
        <main>
          <Hero />
          <Marquee />
          <Certifications />
          <Projects />
          <Skills />
          <Extras />
        </main>
      </div>
      <Footer />
    </>
  );
}
