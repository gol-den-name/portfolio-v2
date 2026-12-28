import { Credentials } from "@/components/sections/Credentials";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

// Main portfolio landing page: composes modular sections sourced from src/data/portfolio.ts.
// To add, reorder, or remove sections, edit this file; to edit content, update src/data/portfolio.ts.
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <Hero />
      <Skills />
      <Projects />
      <Credentials />
      <Footer />
    </main>
  );
}
