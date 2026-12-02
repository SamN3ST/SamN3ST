import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { DevlogSection } from './components/DevlogSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StackMatrixSection } from './components/StackMatrixSection';
import rawDevlog from './data/devlog.json';
import rawProfile from './data/profile.json';
import rawProjects from './data/projects.json';
import { useTheme } from './hooks/useTheme';
import type { DevlogEntry, Profile, Project } from './types/portfolio';

const profile = rawProfile as Profile;
const projects = rawProjects as Project[];
const devlogEntries = rawDevlog as DevlogEntry[];

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string>('all');

  const latestDevlogEntry = devlogEntries[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Navbar
        profile={profile}
        theme={theme}
        onToggleTheme={toggleTheme}
        totalDevlogEntries={devlogEntries.length}
      />

      <main>
        <HeroSection
          profile={profile}
          latestEntry={latestDevlogEntry}
          totalProjects={projects.length}
        />

        <StackMatrixSection
          experienceSkills={profile.experienceSkills}
          currentProjectsStack={profile.currentProjectsStack}
        />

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

      <ContactFooter profile={profile} />
    </div>
  );
}

export default App;
