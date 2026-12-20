import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Handshake, ShieldCheck, Timer } from "lucide-react";
import { company, fleet, images } from "@/content/site";
import { FullLogo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { CTASection, PageHero, PhotoBox, SectionHeading, Value } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us — Family-Owned Trucking in Macomb, MI",
  description:
    "Atlas Express Transport is a family-owned specialized trucking company in Macomb, Michigan, built on reliability, safety and personal customer service.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Timer, title: "Reliability", text: "We give realistic timelines and keep them. When something changes on the road, you hear it from us first." },
  { icon: ShieldCheck, title: "Safety", text: "Proper securement, well-maintained equipment and careful driving protect your cargo, our drivers and everyone on the road." },
  { icon: Handshake, title: "Customer Service", text: "Every customer gets a direct line to the people moving their freight — not a ticket number." },
  { icon: Award, title: "Professionalism", text: "Clean equipment, on-time arrivals, courteous drivers and accurate paperwork. We represent your business at every dock." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero photo={images.hero}
        eyebrow="About Atlas Express"
        title={<>Family-Owned.<br /><span className="text-accent">Built on Reliability.</span></>}
        intro="A Michigan trucking company where the owners stay close to every load, every driver and every customer."
      />

      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading eyebrow="Our story" title="From one truck to a trusted fleet" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-steel">
              <p>
                <Value v={{ tbd: true, label: "Founding year & how the company started" }} /> Atlas Express Transport
                was founded in {company.city}, Michigan by a family with a simple idea: freight customers deserve a
                carrier that picks up the phone, tells the truth and delivers on time.
              </p>
              <p>
                Today we run a growing fleet serving manufacturers, automotive suppliers,
                industrial businesses and logistics partners. We’ve grown by doing specialized work well — and we’ve
                stayed family-run so every customer still gets the same personal attention.
              </p>
              <p className="text-sm text-slate">
                Draft copy — the company story will be finalized with the Atlas Express team.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <PhotoBox photo={images.about} className="aspect-[4/3] w-full" />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <FullLogo className="w-full max-w-xs" />
          </div>
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4">Our mission</p>
            <blockquote className="display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              “To move our customers’ most demanding freight safely and on time — with the honesty and care of a
              family business.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading center eyebrow="What we stand for" title="Our Values" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="border-t-4 border-accent bg-white p-8 shadow-sm">
                <v.icon className="h-9 w-9 text-accent" aria-hidden />
                <h3 className="display mt-5 text-2xl">{v.title}</h3>
                <p className="mt-3 text-steel">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Experience" title="Specialized work is our everyday work" />
            <p className="mt-6 text-lg leading-relaxed text-steel">
              Machinery, tooling and manufacturing equipment require planning that general freight doesn’t: load
              plans, securement, coordination with riggers and receivers, and drivers who understand what’s on the
              trailer. That’s the work we’ve built our business around.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              <div className="border-l-4 border-accent pl-4">
                <dt className="text-sm text-steel">Years in business</dt>
                <dd className="display mt-1 text-3xl"><Value v={{ tbd: true, label: "Years" }} /></dd>
              </div>
              <div className="border-l-4 border-accent pl-4">
                <dt className="text-sm text-steel">Based in</dt>
                <dd className="display mt-1 text-3xl">{company.city}, {company.stateCode}</dd>
              </div>
              <div className="border-l-4 border-accent pl-4">
                <dt className="text-sm text-steel">USDOT / MC</dt>
                <dd className="mt-1 font-semibold">{company.usdot as string} / {company.mc as string}</dd>
              </div>
              <div className="border-l-4 border-accent pl-4">
                <dt className="text-sm text-steel">Insurance</dt>
                <dd className="mt-1"><Value v={{ tbd: true, label: "Cargo / liability coverage" }} /></dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow mb-4">Meet the owners</p>
            <div className="grid gap-6 sm:grid-cols-2">
              {["Owner", "Co-owner / Operations"].map((role) => (
                <div key={role}>
                  <PhotoBox
                    photo={{ src: null, label: `${role} portrait`, alt: `${role} of Atlas Express Transport` }}
                    className="aspect-[3/4] w-full"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                  <p className="display mt-4 text-xl"><Value v={{ tbd: true, label: "Name" }} /></p>
                  <p className="text-sm text-steel">{role}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-coal py-20 text-white">
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Fleet overview</p>
            <h2 className="display text-4xl">A growing fleet. Zero shortcuts.</h2>
            <p className="mt-4 text-mist">{fleet.summary}</p>
          </div>
          <Link href="/fleet" className="btn btn-primary shrink-0">
            See the fleet <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
