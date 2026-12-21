import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { VideoStage } from './components/VideoStage';
import { StatementBand } from './components/StatementBand';
import { WorkflowShowcase } from './components/WorkflowShowcase';
import { ArchitectureSection } from './components/ArchitectureSection';
import { DownloadSection } from './components/DownloadSection';
import { SiteFooter } from './components/SiteFooter';

export function App() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />
      <main id="main-content">
        <HeroSection
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />
        <VideoStage motionPaused={motionPaused} />
        <StatementBand />
        <WorkflowShowcase />
        <ArchitectureSection />
        <DownloadSection />
      </main>
      <SiteFooter motionPaused={motionPaused} />
    </MotionConfig>
  );
}

export default App;
