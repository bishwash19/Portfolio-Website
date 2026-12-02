import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Leadership } from "@/components/Leadership";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { withOrgName } from "@/components/OrgName";

export const metadata: Metadata = { title: "Leadership" };

export default function LeadershipPage() {
  return (
    <>
      <main id="main">
        <PageHeader eyebrow="Leadership" title={withOrgName("IEEE nec Student Branch")} />
        <Leadership index="01" />
        <Contact index="02" />
      </main>
      <Footer />
    </>
  );
}
