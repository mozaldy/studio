import { HeroSection } from '@/components/hero-section';
import { ProjectsSection } from '@/components/projects-section';
import { AboutSection } from '@/components/about-section';
import { EducationSection } from '@/components/education-section';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
