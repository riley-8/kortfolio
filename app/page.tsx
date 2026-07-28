import { HeroSection } from "@/components/hero/HeroSection";
import { Navigation } from "@/components/layout/Navigation";

export default function HomePage() {
  return (
    <main className="relative bg-kort-void">
      <Navigation />
      <HeroSection />
    </main>
  );
}
