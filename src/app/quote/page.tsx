import type { Metadata } from "next";
import { Clock, FileText, Phone, ShieldCheck } from "lucide-react";
import { company, isTBD, services } from "@/content/site";
import { QuoteForm } from "@/components/QuoteForm";
import { PageHero, Value } from "@/components/ui";

export const metadata: Metadata = {
  title: "Request a Freight Quote",
  description:
    "Request a specialized freight transportation quote from Atlas Express Transport in Macomb, Michigan. Tell us your pickup, delivery and cargo details.",
  alternates: { canonical: "/quote" },
};

const steps = [
  { icon: FileText, title: "Send your details", text: "Pickup, delivery, cargo and timing. Photos and specs help us quote accurately." },
  { icon: Clock, title: "We review it", text: "We check equipment fit, route and schedule — and ask questions if anything is unclear." },
  { icon: ShieldCheck, title: "Get a clear quote", text: "A straightforward price and plan from the people who will actually move your freight." },
];

export default function QuotePage() {
  return (
    <>
      <PageHero photo={services[3].photo}
        eyebrow="Request a quote"
        title={<>Request your <span className="text-accent">transportation quote</span></>}
        intro="The more we know about your cargo, the faster and more accurate your quote. Fields marked * are required."
      />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <QuoteForm />
          </div>
          <aside className="space-y-8 lg:col-span-4">
            <div className="bg-ink p-8 text-white">
              <h2 className="display text-2xl">How it works</h2>
              <ol className="mt-6 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="display flex h-10 w-10 shrink-0 items-center justify-center bg-accent text-lg">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm text-mist">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t-4 border-accent bg-white p-8 shadow-sm">
              <h2 className="display text-2xl">Prefer to talk?</h2>
              <p className="mt-3 text-steel">Call us directly to discuss your shipment.</p>
              {isTBD(company.phoneHref) ? (
                <p className="mt-5"><Value v={company.phone} /></p>
              ) : (
                <a href={`tel:${company.phoneHref}`} className="btn btn-dark mt-5 w-full">
                  <Phone className="h-4 w-4" aria-hidden /> {company.phone as string}
                </a>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
