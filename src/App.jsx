import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Publication from './components/Publication';
import Photography from './components/Photography';
import Contact from './components/Contact';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('theme', 'dark');
      } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('theme', 'light');
      } catch {}
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <Projects />
        <Skills />
        <Experience isDarkMode={isDarkMode} />
        <Publication />
        <Photography />
        <Contact />
      </main>
    </div>
  );
}

export default App;
