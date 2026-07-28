import { Navigation } from "@/components/layout/Navigation";
import { PageIntro } from "@/components/professional/PageIntro";
import { AboutSection } from "@/components/professional/AboutSection";
import { EducationSection } from "@/components/professional/EducationSection";
import { TechStackSection } from "@/components/professional/TechStackSection";
import { ProjectsSection } from "@/components/professional/ProjectsSection";
import { LearningSection } from "@/components/professional/LearningSection";
import { ContactSection } from "@/components/professional/ContactSection";

export default function ProfessionalPage() {
  return (
    <main className="relative bg-kort-void min-h-screen">
      <Navigation />
      <PageIntro />
      <AboutSection />
      <EducationSection />
      <TechStackSection />
      <ProjectsSection />
      <LearningSection />
      <ContactSection />
    </main>
  );
}
