import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ProjectSection from './components/ProjectSection';
import Experience from './components/Experience';
import Education from './components/Education';
import GithubSection from './components/GithubSection';
import CurrentFocus from './components/CurrentFocus';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import CyberpunkOverlay from './components/CyberpunkOverlay';

export default function App() {
  return (
    <>
      <CyberpunkOverlay />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectSection />
        <Experience />
        <Education />
        <GithubSection />
        <CurrentFocus />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
