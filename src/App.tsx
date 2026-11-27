import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { DevlogSection } from './components/DevlogSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StackMatrixSection } from './components/StackMatrixSection';
import rawDevlog from './data/devlog.json';
import rawProjects from './data/projects.json';
import { useTheme } from './hooks/useTheme';
import type { DevlogEntry, Project } from './types/portfolio';

const projects = rawProjects as Project[];
const devlogEntries = rawDevlog as DevlogEntry[];

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string>('all');

  const primaryProject = projects[0];
  const latestDevlogEntry = devlogEntries[0];

  return (
    <div className="min-h-screen blueprint-grid bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        totalDevlogEntries={devlogEntries.length}
      />

      <main>
        <HeroSection
          featuredProject={primaryProject}
          latestEntry={latestDevlogEntry}
          totalProjects={projects.length}
          totalDevlogEntries={devlogEntries.length}
        />

        <StackMatrixSection />

        <FeaturedProjectsSection
          projects={projects}
          activeProjectFilter={selectedProjectSlug}
          onSelectProjectForDevlog={(slug) => setSelectedProjectSlug(slug)}
        />

        <DevlogSection
          entries={devlogEntries}
          projects={projects}
          selectedProject={selectedProjectSlug}
          onSelectProject={(slug) => setSelectedProjectSlug(slug)}
        />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
