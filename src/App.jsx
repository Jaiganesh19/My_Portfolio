import { useState } from 'react';
import { PERSONAL_INFO } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useReveal } from './hooks/useReveal';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Tools } from './components/Tools';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('All');

  useReveal(`${skillFilter}-${projectFilter}`);

  const handleResumeClick = () => {
    if (PERSONAL_INFO.resumeAvailable && PERSONAL_INFO.resumeUrl) {
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumeUrl;
      link.download = PERSONAL_INFO.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero onResumeClick={handleResumeClick} />
        <About />
        <Skills onFilterChange={setSkillFilter} />
        <Tools />
        <Experience />
        <Projects onSelectProject={setSelectedProject} onFilterChange={setProjectFilter} />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
