import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { Solutions } from "@/app/components/Solutions";
import { Benefits } from "@/app/components/Benefits";
import { Stats } from "@/app/components/Stats";
import { Testimonials } from "@/app/components/Testimonials";
import { CTA } from "@/app/components/CTA";
import { Footer } from "@/app/components/Footer";
import { AIChat } from "@/app/components/AIChat";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Benefits />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}