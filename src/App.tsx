import { MotionConfig } from 'framer-motion';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { VideoStage } from './components/VideoStage';
import { StatementBand } from './components/StatementBand';
import { WorkflowShowcase } from './components/WorkflowShowcase';
import { ArchitectureSection } from './components/ArchitectureSection';
import { DownloadSection } from './components/DownloadSection';
import { TermsSection } from './components/TermsSection';
import { SiteFooter } from './components/SiteFooter';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <VideoStage />
        <StatementBand />
        <WorkflowShowcase />
        <ArchitectureSection />
        <DownloadSection />
        <TermsSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}

export default App;
