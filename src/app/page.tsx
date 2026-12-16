import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { CommandPalette } from "@/components/command-palette";
import { SpotlightEffect } from "@/components/spotlight-effect";
import { About } from "@/components/about";
import { Startup } from "@/components/startup";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Highlights />
        <About />
        <Startup />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <SpotlightEffect />
    </>
  );
}
