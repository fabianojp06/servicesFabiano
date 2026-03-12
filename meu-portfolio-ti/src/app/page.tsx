import { ContactSection } from "@/components/sections/Contact";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/Projects";
import { ServicesSection } from "@/components/sections/Services";
import { Header } from "@/components/layout/Header";
import { sendContactEmail } from "@/actions/sendEmail";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Header />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection onSubmit={sendContactEmail} />

    </main>
  );
}