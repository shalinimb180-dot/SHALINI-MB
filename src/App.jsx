import { useEffect, useState } from 'react';
import {
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  EducationSection,
  CertificationSection,
  AchievementsSection,
  ContactSection,
  Footer,
  Navbar
} from './components';

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#040817] text-white">
      <div className="pointer-events-none fixed inset-0 bg-hero-gradient opacity-90" />
      <Navbar />
      <main className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-24 lg:px-10">
        <div className="reveal reveal-slow">
          <HeroSection />
        </div>
        <div className="reveal">
          <AboutSection />
        </div>
        <div className="reveal reveal-slow">
          <SkillsSection />
        </div>
        <div className="reveal">
          <ProjectsSection />
        </div>
        <div className="reveal reveal-slow">
          <EducationSection />
        </div>
        <div className="reveal">
          <CertificationSection />
        </div>
        <div className="reveal reveal-slow">
          <AchievementsSection />
        </div>
        <div className="reveal reveal-slow">
          <ContactSection />
        </div>
      </main>
      <Footer />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(107,109,255,0.16),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(138,77,255,0.14),transparent_20%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[-10%] top-[10%] h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-3xl animate-float" />
        <div className="absolute left-[-10%] top-[60%] h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-3xl animate-float" />
      </div>
    </div>
  );
}

export default App;
