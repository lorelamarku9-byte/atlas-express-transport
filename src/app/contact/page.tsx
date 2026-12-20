import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AtSign, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { company, fleet, isTBD, text } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHero, SectionHeading, Value } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us — Trucking Company in Macomb, Michigan",
  description:
    "Contact Atlas Express Transport, a family-owned specialized trucking company in Macomb, Michigan. Call, email or send us a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    {
      icon: Phone,
      title: "Call us",
      body: isTBD(company.phoneHref) ? <Value v={company.phone} /> : (
        <a href={`tel:${company.phoneHref}`} className="font-semibold whitespace-nowrap hover:text-accent">{company.phone as string}</a>
      ),
    },
    {
      icon: Mail,
      title: "Email us",
      body: isTBD(company.email) ? <Value v={company.email} /> : (
        <a href={`mailto:${company.email}`} className="font-semibold hover:text-accent">{text(company.email).replace("@", "@\u200b")}</a>
      ),
    },
    {
      icon: MapPin,
      title: "Location",
      body: (
        <address className="not-italic">
          <Value v={company.streetAddress} /><br />
          {company.city}, {company.stateCode} <Value v={company.postalCode} />
        </address>
      ),
    },
    { icon: Navigation, title: "Service area", body: <Value v={company.serviceArea} /> },
    {
      icon: AtSign,
      title: "Instagram",
      body: (
        <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-accent">
          {company.instagramHandle}
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHero photo={fleet.gallery[2]}
        eyebrow="Contact"
        title={<>Let’s talk <span className="text-accent">freight</span></>}
        intro="Questions about a shipment, our equipment or a regular transportation partnership? Reach out — you’ll hear back from the owners."
      />

      <section className="relative z-10 -mt-10">
        <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {cards.map((c) => (
            <li key={c.title} className="border-t-4 border-accent bg-white p-6 shadow-lg">
              <c.icon className="h-7 w-7 text-accent" aria-hidden />
              <h2 className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-steel">{c.title}</h2>
              <div className="mt-2">{c.body}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Send a message" title="Get in touch" />
            <p className="mt-4 mb-8 text-steel">
              Need pricing for a specific load?{" "}
              <Link href="/quote" className="font-semibold text-accent underline">Use the quote request form</Link>{" "}
              so we get all the shipment details.
            </p>
            <ContactForm />
          </div>
          <div className="space-y-8 lg:col-span-5">
            <div className="bg-ink p-8 text-white">
              <h2 className="display flex items-center gap-3 text-2xl"><Clock className="h-6 w-6 text-accent" aria-hidden /> Business hours</h2>
              <dl className="mt-6 divide-y divide-white/10">
                {company.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-3">
                    <dt className="text-mist">{h.days}</dt>
                    <dd><Value v={h.time} /></dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border-t-4 border-accent bg-white p-8 shadow-sm">
              <h2 className="display text-2xl">Authority &amp; registration</h2>
              <dl className="mt-5 divide-y divide-mist">
                {company.credentials.map((c) => (
                  <div key={c.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt>
                      <span className="font-semibold">{c.label}</span>
                      <span className="block text-xs text-slate">{c.note}</span>
                    </dt>
                    <dd className="font-mono text-ink">{c.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="overflow-hidden bg-white shadow-sm">
              <iframe
                title="Map: 52717 Paint Creek Dr, Macomb, MI 48042"
                src="https://www.google.com/maps?q=52717+Paint+Creek+Dr,+Macomb,+MI+48042&z=13&output=embed"
                className="h-80 w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <p className="text-sm text-steel">52717 Paint Creek Dr, Macomb, MI 48042</p>
                <Link href="/quote" className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wider text-accent">
                  Request a quote <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
