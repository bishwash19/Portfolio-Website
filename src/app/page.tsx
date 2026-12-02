import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <About index="01" />
        <Projects index="02" />
        <Skills index="03" />
        <Contact index="04" />
      </main>
      <Footer />
    </>
  );
}
