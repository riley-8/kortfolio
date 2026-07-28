import { Navigation } from "@/components/layout/Navigation";
import { KourtSection } from "@/components/kreative/KourtSection";
import { EducationCanvas } from "@/components/kreative/EducationCanvas";
import { ProjectsCanvas } from "@/components/kreative/ProjectsCanvas";
import { TechStackCanvas } from "@/components/kreative/TechStackCanvas";
import { UpcomingMenu } from "@/components/kreative/UpcomingMenu";
import { InterestsSection } from "@/components/kreative/InterestsSection";
import { KontactSection } from "@/components/kreative/KontactSection";

export default function KreativePage() {
  return (
    <main className="relative bg-kort-void min-h-screen">
      <Navigation />
      <KourtSection />
      <EducationCanvas />
      <ProjectsCanvas />
      <TechStackCanvas />
      <UpcomingMenu />
      <InterestsSection />
      <KontactSection />
    </main>
  );
}
