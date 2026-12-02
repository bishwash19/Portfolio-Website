import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <main id="main">
        <PageHeader eyebrow="Contact" title="Get in touch" accent="Email first. Everything else is slower." tone="dark" />
        <Contact index="01" />
      </main>
      <Footer />
    </>
  );
}
