import type { Metadata } from "next";
import { company } from "@/content/site";
import { PageHero, Value } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Atlas Express Transport LLC collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro="Last updated: [date to be set at launch]" />
      <section className="py-16 sm:py-24">
        <div className="container-x max-w-3xl">
          <p className="mb-10 border-l-4 border-amber bg-amber/10 px-5 py-4 text-sm [color:#7a5000]">
            Template for the prototype. Have this policy reviewed before the site goes live.
          </p>
          <div className="space-y-8 leading-relaxed text-steel [&_h2]:display [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-ink">
            <div>
              <h2>Who we are</h2>
              <p>{company.name} (“we”, “us”) is a transportation company based in {company.city}, {company.state}. This policy explains how we handle information you provide through this website.</p>
            </div>
            <div>
              <h2>Information we collect</h2>
              <p>When you submit a quote request or contact form, we collect the details you provide, such as your name, company, email address, phone number, shipment details and any files you attach. Our hosting provider may also log basic technical data (such as IP address and browser type) for security and performance.</p>
            </div>
            <div>
              <h2>How we use it</h2>
              <p>We use your information only to respond to your inquiry, prepare quotes, provide transportation services and communicate with you about them. We do not sell your personal information.</p>
            </div>
            <div>
              <h2>Sharing</h2>
              <p>We share information only with service providers who help us operate this website and our business (for example, email and hosting providers), or when required by law.</p>
            </div>
            <div>
              <h2>Cookies & analytics</h2>
              <p>This website does not currently use advertising cookies. If we add analytics in the future, we will update this policy and ask for consent where required.</p>
            </div>
            <div>
              <h2>Retention & security</h2>
              <p>We keep inquiry information only as long as needed for the purposes above and take reasonable measures to protect it.</p>
            </div>
            <div>
              <h2>Your choices</h2>
              <p>You may ask us to access, correct or delete the personal information you have submitted by contacting us.</p>
            </div>
            <div>
              <h2>Contact</h2>
              <p>{company.name}, {company.city}, {company.state}. Email: <Value v={company.email} /></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
