import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/site";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { CTASection, PageHero, PendingBadge, PhotoBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services — Specialized Freight & Machinery Transportation in Michigan",
  description:
    "Specialized freight, industrial machinery, automotive and manufacturing equipment transportation from Macomb, Michigan. Request a quote from Atlas Express Transport.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero photo={services[5].photo}
        eyebrow="Services"
        title={<>Transportation built around <span className="text-accent">your cargo</span></>}
        intro="From production tooling to industrial machinery, we plan every load around what it is, where it’s going and when it needs to be there."
      />

      <nav aria-label="Services on this page" className="sticky top-20 z-30 border-b border-mist bg-paper/95 backdrop-blur">
        <ul className="container-x flex gap-6 overflow-x-auto py-4 text-sm font-semibold whitespace-nowrap">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="text-steel hover:text-accent">{s.title.replace(" Transportation", "")}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className={`py-20 sm:py-28 ${i % 2 ? "bg-white" : ""}`}
          >
            <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center bg-ink text-accent">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="display text-5xl text-mist">0{i + 1}</span>
                  {!s.confirmed && <PendingBadge />}
                </div>
                <h2 id={`${s.slug}-title`} className="display mt-6 text-[1.9rem] min-[400px]:text-4xl sm:text-5xl">{s.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-steel">{s.description}</p>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Cargo examples</h3>
                    <ul className="mt-3 space-y-2">
                      {s.cargoExamples.map((c) => (
                        <li key={c} className="flex gap-2 text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Industries served</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.industries.map((ind) => (
                        <li key={ind} className="border border-mist bg-paper px-3 py-1 text-sm">{ind}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link href={`/quote?service=${s.slug}`} className="btn btn-primary mt-10">
                  Get a quote for this service <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              </Reveal>
              <Reveal delay={120} className={i % 2 ? "lg:order-1" : ""}>
                <PhotoBox photo={s.photo} className="aspect-[4/3] w-full" />
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-coal py-16 text-white">
        <div className="container-x max-w-4xl text-center">
          <h2 className="display text-3xl sm:text-4xl">Don’t see your cargo listed?</h2>
          <p className="mt-4 text-mist">
            Send us the details anyway. If it’s something we can move safely, we’ll quote it. If it isn’t, we’ll tell
            you straight away.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
