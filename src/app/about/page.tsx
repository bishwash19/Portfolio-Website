import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { withOrgName } from "@/components/OrgName";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <PageHeader
          eyebrow="About"
          title="CS student"
          accent={withOrgName("Studying at Nepal Engineering College, building on the side, leading the IEEE nec Student Branch.")}
        />
        <About index="01" />
        <Education index="02" />
        <Achievements index="03" />
        <Contact index="04" />
      </main>
      <Footer />
    </>
  );
}
