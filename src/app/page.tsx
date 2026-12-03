import { Navbar } from "@/components/ui/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PageLoader } from "@/components/ui/PageLoader";
import { ParallaxAtmosphere } from "@/components/ui/ParallaxAtmosphere";
import { KeshavAssistant } from "@/components/ui/KeshavAssistant";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { GitHubDashboardSection } from "@/components/sections/GitHubDashboardSection";
import { CraftSection } from "@/components/sections/CraftSection";
import { EngineeringProjectsSection } from "@/components/sections/EngineeringProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-xl focus:bg-[#FFD43B] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#0D0D0B]"
      >
        Skip to main content
      </a>
      <PageLoader />
      <ParallaxAtmosphere />
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <AchievementsSection />
        <GitHubDashboardSection />
        <CraftSection />
        <EngineeringProjectsSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
      <KeshavAssistant />
    </>
  );
}
