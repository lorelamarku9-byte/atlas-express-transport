import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "@/content/site";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { CTASection, PageHero, PhotoBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "Industries We Serve — Automotive, Manufacturing & Industrial",
  description:
    "Trucking for Michigan’s automotive, manufacturing, industrial machinery, construction and logistics industries. Family-owned carrier based in Macomb, MI.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero photo={industries[0].photo}
        eyebrow="Industries"
        title={<>We know <span className="text-accent">your industry</span></>}
        intro="Every industry moves differently. Here’s how we support the businesses we work with most."
      />
      <nav aria-label="Industries on this page" className="border-b border-mist bg-white">
        <ul className="container-x flex flex-wrap gap-3 py-6">
          {industries.map((ind) => (
            <li key={ind.slug}>
              <a href={`#${ind.slug}`} className="inline-flex items-center gap-2 border border-mist px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent">
                <Icon name={ind.icon} className="h-4 w-4" /> {ind.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {industries.map((ind, i) => (
        <section key={ind.slug} id={ind.slug} className={`py-20 sm:py-24 ${i % 2 ? "bg-white" : ""}`} aria-labelledby={`${ind.slug}-t`}>
          <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
              <PhotoBox photo={ind.photo} className="aspect-[4/3] w-full" />
            </Reveal>
            <Reveal delay={120} className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : ""}`}>
              <Icon name={ind.icon} className="h-10 w-10 text-accent" />
              <h2 id={`${ind.slug}-t`} className="display mt-4 text-[1.9rem] min-[400px]:text-4xl sm:text-5xl">{ind.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-steel">{ind.description}</p>
              <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-accent">Typical requirements</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {ind.needs.map((n) => (
                  <li key={n} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden /> {n}</li>
                ))}
              </ul>
              <Link href="/quote" className="btn btn-dark mt-10">
                Request a quote <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </section>
      ))}
      <CTASection />
    </>
  );
}
