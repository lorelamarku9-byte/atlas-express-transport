import type { Metadata } from "next";
import { Check, Images, Layers, Truck } from "lucide-react";
import { fleet, workGallery } from "@/content/site";
import { WorkGallery } from "@/components/WorkGallery";
import { CTASection, PageHero, SectionHeading, Value } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Work & Fleet — Loads, Trucks & Trailers",
  description:
    "Photos of real Atlas Express Transport loads and equipment: industrial machinery, steel, piping and building materials on 53′ flatbed, Conestoga and step-deck Conestoga trailers from Macomb, Michigan.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const hero = workGallery.find((p) => p.label === "Indoor delivery") ?? workGallery[0];
  return (
    <>
      <PageHero
        photo={hero}
        eyebrow="Work & fleet"
        title={<>Real loads. <span className="text-accent">Secured right.</span></>}
        intro="Freight our drivers have moved and the equipment we move it on: machinery, steel, piping and building materials on our 53′ flatbeds and Conestogas."
      />

      <nav aria-label="On this page" className="border-b border-mist bg-white">
        <ul className="container-x flex flex-wrap gap-3 py-6">
          <li>
            <a href="#photos" className="inline-flex items-center gap-2 border border-mist px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent">
              <Images className="h-4 w-4" aria-hidden /> Photo gallery
            </a>
          </li>
          <li>
            <a href="#fleet" className="inline-flex items-center gap-2 border border-mist px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent">
              <Truck className="h-4 w-4" aria-hidden /> Our fleet &amp; trailers
            </a>
          </li>
        </ul>
      </nav>

      <section id="photos" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Loads we’ve hauled" />
          <div className="mt-10">
            <WorkGallery photos={workGallery} />
          </div>
        </div>
      </section>

      <section id="fleet" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Our fleet" title={<>A growing fleet. <span className="text-accent">One standard.</span></>} intro={fleet.summary} />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {fleet.trailers.map((t, i) => (
              <li key={t.name} className="relative border-t-4 border-accent bg-paper p-8">
                <span className="display absolute top-6 right-6 text-4xl text-mist">0{i + 1}</span>
                <Layers className="h-9 w-9 text-accent" aria-hidden />
                <h3 className="display mt-5 text-2xl">{t.name}</h3>
                <p className="mt-3 text-steel">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow="Specifications" title="Fleet capabilities" intro="Send us your load details and we’ll confirm the right trailer and securement before quoting." />
            <ul className="mt-10 space-y-3">
              {fleet.capabilities.map((c) => (
                <li key={c} className="flex gap-3 text-mist">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden border border-white/10">
            <table className="w-full text-left">
              <caption className="sr-only">Fleet specifications</caption>
              <tbody className="divide-y divide-white/10">
                {fleet.specs.map((s) => (
                  <tr key={s.label} className="odd:bg-white/[0.03]">
                    <th scope="row" className="w-1/2 px-6 py-4 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-mist">
                      {s.label}
                    </th>
                    <td className="px-6 py-4 text-white"><Value v={s.value} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTASection title="Have a load like these?" text="Send us the details and photos of your freight. We’ll tell you the right trailer and give you a clear, honest quote." />
    </>
  );
}
