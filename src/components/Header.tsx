"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { company, isTBD, nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const phoneHref = isTBD(company.phoneHref) ? null : `tel:${company.phoneHref}`;
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        open ? "bg-ink" : scrolled ? "bg-ink/95 shadow-lg shadow-black/20 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Atlas Express Transport — home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`relative block px-2.5 py-2 font-[family-name:var(--font-display)] text-[0.9rem] whitespace-nowrap xl:px-3 font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active(item.href) ? "text-white" : "text-mist hover:text-white"
                  }`}
                >
                  {item.label}
                  {active(item.href) && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-accent" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <span className="hidden xl:contents">
          {phoneHref ? (
            <a href={phoneHref} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-white hover:text-accent">
              <Phone className="h-4 w-4 text-accent" aria-hidden /> {company.phone as string}
            </a>
          ) : (
            <span className="flex items-center gap-2 text-xs text-slate" title="Phone number to be confirmed">
              <Phone className="h-4 w-4 text-accent" aria-hidden /> <span className="whitespace-nowrap">Phone TBD</span>
            </span>
          )}
          </span>
          <Link href="/quote" className="btn btn-primary !px-5 !py-3 text-sm whitespace-nowrap">
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-20 h-[calc(100dvh-5rem)] overflow-y-auto bg-ink lg:hidden ${open ? "block" : "hidden"}`}
      >
        <nav aria-label="Mobile" className="container-x flex h-full flex-col py-8">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`display block py-4 text-3xl ${active(item.href) ? "text-accent" : "text-white"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pb-6">
            <Link href="/quote" onClick={() => setOpen(false)} className="btn btn-primary w-full">Request a Quote</Link>
            {phoneHref && (
              <a href={phoneHref} className="btn btn-ghost w-full">
                <Phone className="h-4 w-4" aria-hidden /> Call {company.phone as string}
              </a>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
