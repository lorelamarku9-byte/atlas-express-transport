import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "./icons";
import { company, isTBD, nav, services, text } from "@/content/site";
import { FullLogo } from "./Logo";
import { Value } from "./ui";

export function Footer() {
  return (
    <footer className="bg-ink text-mist">
      <div className="hazard h-1.5" aria-hidden />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <FullLogo className="w-52" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate">
            Family-owned specialized trucking from {company.city}, {company.state}. Dependable freight
            transportation for manufacturers, automotive suppliers and industrial businesses.
          </p>
          <dl className="mt-6 grid max-w-xs grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate">
            {company.credentials.map((c) => (
              <div key={c.label} className="flex gap-2" title={c.note}>
                <dt className="font-semibold text-mist">{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-2">
          <h2 className="display mb-5 text-lg text-white">Company</h2>
          <ul className="space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-accent">{n.label}</Link></li>
            ))}
            <li><Link href="/quote" className="hover:text-accent">Request a Quote</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="display mb-5 text-lg text-white">Services</h2>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="hover:text-accent">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="display mb-5 text-lg text-white">Contact</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              {isTBD(company.phoneHref) ? <Value v={company.phone} /> : (
                <a href={`tel:${company.phoneHref}`} className="hover:text-accent">{company.phone as string}</a>
              )}
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              {isTBD(company.email) ? <Value v={company.email} /> : (
                <a href={`mailto:${company.email}`} className="hover:text-accent">{text(company.email).replace("@", "@\u200b")}</a>
              )}
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>{text(company.streetAddress)}<br />{company.city}, {company.stateCode} {text(company.postalCode)}</span>
            </li>
            <li className="flex gap-3">
              <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{company.instagramHandle}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>© {company.copyrightYear} {company.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
            <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent"><InstagramIcon className="h-3.5 w-3.5" aria-hidden /> Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
