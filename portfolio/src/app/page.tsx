import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Research } from "@/components/sections/Research";
import { Journey } from "@/components/sections/Journey";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-navy-900">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Research />
      <Journey />
      <Vision />
      <Contact />
      <Footer />
    </main>
  );
}
