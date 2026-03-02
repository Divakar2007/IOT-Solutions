import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import CredentialsSection from "@/components/CredentialsSection";
import FooterContact from "@/components/FooterContact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-deep-black)] selection:bg-[var(--color-neon-cyan)] selection:text-black">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <CredentialsSection />
      <FooterContact />
    </main>
  );
}
