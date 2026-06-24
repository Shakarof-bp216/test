import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsGrid from './components/SkillsGrid';
import ProjectsSection from './components/ProjectsSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 transition-colors duration-300 antialiased overflow-x-hidden flex flex-col justify-between">
        {/* Frozen glass sticky navigation */}
        <Navbar />

        {/* Dynamic content layers */}
        <main className="flex-1 w-full">
          {/* 1. Hero Zone */}
          <Hero />

          {/* 2. Biography & Stats */}
          <About />

          {/* 3. Engineering capabilities bar chart */}
          <SkillsGrid />

          {/* 4. Portfolio items filter grids with code console play sessions */}
          <ProjectsSection />

          {/* 5. Chronological experiences */}
          <ExperienceTimeline />

          {/* 6. Professional Peer quotes slider */}
          <Testimonials />

          {/* 7. Stateful message form with local storage review lead and location maps */}
          <Contact />
        </main>

        {/* Dynamic global visual footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
