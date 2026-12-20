import type { Metadata } from "next";
import { Check, Layers } from "lucide-react";
import { fleet, images } from "@/content/site";
import { FleetGallery } from "@/components/FleetGallery";
import { CTASection, PageHero, SectionHeading, Value } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Fleet — Trucks & Trailers",
  description:
    "Meet the Atlas Express Transport fleet: well-maintained trucks and trailers for specialized freight, machinery and equipment transportation from Macomb, Michigan.",
  alternates: { canonical: "/fleet" },
};

export default function FleetPage() {
  return (
    <>
      <PageHero photo={images.fleet}
        eyebrow="Our fleet"
        title={<>A growing fleet. <span className="text-accent">One standard.</span></>}
        intro={fleet.summary}
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Equipment on the road" />
          <div className="mt-12">
            <FleetGallery photos={fleet.gallery} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Trailers"
            title="Trailer options"
            intro="All 53-foot equipment, open or covered, so we can match the trailer to your cargo."
          />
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
            <SectionHeading light eyebrow="Specifications" title="Fleet capabilities" intro="Exact specifications are being confirmed. Contact us with your load details and we’ll confirm fit before quoting." />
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

      <CTASection title="Not sure your load fits?" text="Send us dimensions and weight and we’ll confirm the right equipment before you commit." />
    </>
  );
}
