import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { ExpertiseSection } from '@/components/ExpertiseSection';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';
import { ProjectModal } from '@/components/ProjectModal';
import { ProjectsSection } from '@/components/ProjectsSection';
import { dictionary, type Lang, type Project } from '@/data/portfolio';
import './index.css';

function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const t = dictionary[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.metaDescription);
    }
  }, [lang, t.metaTitle, t.metaDescription]);

  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'expertise', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio" lang={lang}>
        <Navbar
          lang={lang}
          onToggleLang={setLang}
          activeSection={activeSection}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
          onCloseMenu={() => setMenuOpen(false)}
        />

        <main id="top">
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <ProjectsSection
            lang={lang}
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <ExpertiseSection lang={lang} />
          <ContactSection lang={lang} />
        </main>

        <ProjectModal
          lang={lang}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
