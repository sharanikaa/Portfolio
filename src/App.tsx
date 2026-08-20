import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Leadership } from './components/Leadership';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-indigo-500/20 selection:text-indigo-700">
        
        {/* NAVBAR */}
        <Navbar />

        {/* MAIN PAGE FLOW */}
        <main>
          {/* HERO */}
          <Hero />

          {/* ABOUT */}
          <About />

          {/* EXPERIENCE */}
          <Experience />

          {/* PROJECTS */}
          <Projects />

          {/* SKILLS */}
          <Skills />

          {/* CERTIFICATIONS */}
          <Certifications />

          {/* LEADERSHIP */}
          <Leadership />

          {/* CONTACT */}
          <Contact />
        </main>

        {/* FOOTER */}
        <Footer />

      </div>
    </ThemeProvider>
  );
}

export default App;
