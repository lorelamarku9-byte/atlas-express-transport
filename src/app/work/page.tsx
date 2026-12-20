import type { Metadata } from "next";
import { workGallery } from "@/content/site";
import { WorkGallery } from "@/components/WorkGallery";
import { CTASection, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Work — Loads We’ve Hauled",
  description:
    "Photos of real Atlas Express Transport loads: industrial machinery, process piping, steel plates and trusses, engineered lumber and building materials on flatbed and Conestoga trailers from Macomb, Michigan.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const hero = workGallery.find((p) => p.label === "Indoor delivery") ?? workGallery[0];
  return (
    <>
      <PageHero
        photo={hero}
        eyebrow="Our work"
        title={<>Real loads. <span className="text-accent">Secured right.</span></>}
        intro="A look at freight our drivers have moved: machinery, steel, piping and building materials, loaded, secured and delivered on our flatbeds and Conestogas."
      />
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <WorkGallery photos={workGallery} />
        </div>
      </section>
      <CTASection title="Have a load like these?" text="Send us the details and photos of your freight. We’ll tell you the right trailer and give you a clear, honest quote." />
    </>
  );
}
