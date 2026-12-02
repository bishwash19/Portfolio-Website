import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <main id="main">
        <PageHeader
          eyebrow="Work"
          title="Things I have built"
          accent="A full-stack pharmacy system and an ongoing TinyML research project."
        />
        <Projects index="01" />
        <Skills index="02" />
        <Contact index="03" />
      </main>
      <Footer />
    </>
  );
}
