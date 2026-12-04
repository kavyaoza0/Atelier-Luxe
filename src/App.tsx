import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StudioIntro } from './components/StudioIntro';
import { SpatialTraversal } from './components/SpatialTraversal';
import { SelectedWork } from './components/SelectedWork';
import { MaterialsStatement } from './components/MaterialsStatement';
import { Services } from './components/Services';
import { Approach } from './components/Approach';
import { Philosophy } from './components/Philosophy';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { AboutModal } from './components/AboutModal';
import { FolioBar } from './components/FolioBar';
import { CustomCursor } from './components/CustomCursor';
import { CursorProvider } from './context/CursorContext';
import { AmbientAudioProvider } from './context/AmbientAudioContext';
import { ThemeProvider } from './context/ThemeContext';
import { Project } from './types';
import { projects } from './data/projects';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SectionRevealProps {
  children: React.ReactNode;
  yOffset?: number;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  bottomMargin?: string;
}

const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  yOffset = 24,
  delay = 0,
  duration = 0.85,
  immediate = false,
  bottomMargin = '-60px',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={yOffset !== 0 ? { opacity: 0, y: yOffset } : { opacity: 0 }}
        animate={yOffset !== 0 ? { opacity: 1, y: 0 } : { opacity: 1 }}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={yOffset !== 0 ? { opacity: 0, y: yOffset } : { opacity: 0 }}
      whileInView={yOffset !== 0 ? { opacity: 1, y: 0 } : { opacity: 1 }}
      viewport={{ once: true, amount: 'some', margin: `0px 0px ${bottomMargin} 0px` }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWork = () => {
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTraverse = () => {
    const traverseEl = document.getElementById('traverse');
    if (traverseEl) {
      traverseEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToApproach = () => {
    const approachEl = document.getElementById('approach');
    if (approachEl) {
      approachEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <AmbientAudioProvider>
        <CursorProvider>
          <div className="min-h-screen bg-canvas text-ink font-sans selection:bg-stone selection:text-ink paper-grain transition-colors duration-300">
            {/* Custom Editorial Cursor */}
            <CustomCursor />

        {/* 01. Minimal Luxury Navigation */}
        <Navbar onOpenProjectConsultation={scrollToContact} />

        {/* 02. Immersive Hero */}
        <main>
          <SectionReveal immediate yOffset={12} duration={0.7}>
            <Hero
              onExploreWork={scrollToWork}
              onDiscoverApproach={scrollToApproach}
              onTraverseSpace={scrollToTraverse}
            />
          </SectionReveal>

          {/* 03. Studio Introduction */}
          <SectionReveal>
            <StudioIntro onOpenAbout={() => setIsAboutModalOpen(true)} />
          </SectionReveal>

          {/* 04. Spatial Traversal: Scroll Vertically to Traverse Space (opacity-only to preserve sticky viewport) */}
          <SectionReveal yOffset={0} duration={0.9} bottomMargin="-40px">
            <SpatialTraversal onOpenProject={(proj) => setSelectedProject(proj)} />
          </SectionReveal>

          {/* 05. Selected Projects */}
          <SectionReveal>
            <SelectedWork onOpenProject={(proj) => setSelectedProject(proj)} />
          </SectionReveal>

          {/* 05. A Statement About Materials */}
          <SectionReveal>
            <MaterialsStatement />
          </SectionReveal>

          {/* 06. Disciplines & Practice (Services) */}
          <SectionReveal>
            <Services />
          </SectionReveal>

          {/* 07. Our Approach & Methodology */}
          <SectionReveal>
            <Approach />
          </SectionReveal>

          {/* 07. The Studio Philosophy */}
          <SectionReveal>
            <Philosophy />
          </SectionReveal>

          {/* 08. Contact / Start a Project */}
          <SectionReveal>
            <ContactSection />
          </SectionReveal>
        </main>

        {/* 09. Minimal Footer */}
        <SectionReveal yOffset={16} duration={0.75} bottomMargin="-20px">
          <Footer />
        </SectionReveal>

        {/* Architectural Project Monograph Lightbox */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(proj) => setSelectedProject(proj)}
          allProjects={projects}
        />

        {/* Studio Monograph Modal */}
        <AboutModal
          isOpen={isAboutModalOpen}
          onClose={() => setIsAboutModalOpen(false)}
          onStartProject={scrollToContact}
        />

          {/* Discreet Monograph Folio Quick-Jump Bar */}
          <FolioBar onOpenProject={(proj) => setSelectedProject(proj)} />
          </div>
        </CursorProvider>
      </AmbientAudioProvider>
    </ThemeProvider>
  );
}
