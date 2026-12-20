import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { isTBD, type Field, type Photo } from "@/content/site";

/** Renders a confirmed value, or an amber "Confirm: …" chip for unconfirmed data. */
export function Value({ v, className = "" }: { v: Field; className?: string }) {
  if (!isTBD(v)) return <span className={className}>{v}</span>;
  return (
    <span
      className={`inline-flex items-center rounded-sm border border-dashed border-amber bg-amber/10 px-1.5 py-0.5 text-[0.8em] font-medium [color:#a86f00] ${className}`}
      title="Placeholder — to be confirmed with Atlas Express"
    >
      Confirm: {v.label}
    </span>
  );
}

export function PendingBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm border border-dashed border-amber bg-amber/15 px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider [color:#a86f00]">
      Pending confirmation
    </span>
  );
}

/** Real photo via next/image when `src` is set, otherwise a labelled placeholder. */
export function PhotoBox({
  photo,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  dark = true,
}: {
  photo: Photo;
  className?: string;
  priority?: boolean;
  sizes?: string;
  dark?: boolean;
}) {
  if (photo.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${photo.alt}`}
      className={`relative flex items-center justify-center overflow-hidden ${dark ? "bg-graphite text-slate" : "bg-mist/50 text-steel"} ${className}`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, transparent 0 18px, ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} 18px 36px)`,
        }}
      />
      <div className="relative flex max-w-[80%] flex-col items-center gap-2 text-center">
        <Camera className="h-7 w-7 opacity-70" aria-hidden />
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.15em] opacity-90">Photo needed</span>
        <span className="text-xs opacity-75">{photo.label}</span>
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  center = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  light?: boolean;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className={`display text-[2rem] min-[400px]:text-4xl sm:text-5xl lg:text-6xl ${light ? "text-white" : "text-ink"}`}>{title}</Tag>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-mist" : "text-steel"}`}>{intro}</p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  photo,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  photo?: Photo;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      {photo?.src && (
        <div className="absolute inset-0 opacity-30">
          <PhotoBox photo={photo} className="h-full w-full" priority sizes="100vw" />
        </div>
      )}
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-accent/10 to-transparent lg:block" aria-hidden />
      <div className="container-x relative">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} light />
      </div>
      <div className="hazard absolute bottom-0 left-0 h-2 w-full opacity-90" aria-hidden />
    </section>
  );
}

export function CTASection({
  title = "Have cargo to move? Let’s get it there.",
  text = "Tell us what you’re shipping, where it’s going and when. We’ll get back to you with a clear, honest quote.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-accent text-white">
      <div
        className="absolute inset-0 opacity-15"
        style={{ backgroundImage: "repeating-linear-gradient(-45deg, #000 0 2px, transparent 2px 22px)" }}
        aria-hidden
      />
      <div className="container-x relative flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20">
        <div className="max-w-2xl">
          <h2 className="display text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-white/90">{text}</p>
        </div>
        <Link href="/quote" className="btn btn-dark shrink-0 text-base">
          Request a Quote <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.12em] ${light ? "text-white" : "text-ink"} hover:text-accent`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}
