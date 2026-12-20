import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { company, fleet, images, industries, projects, reasons, services } from "@/content/site";
import { Icon, InstagramIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { ArrowLink, CTASection, PhotoBox, SectionHeading } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Intro />
      <ServicesOverview />
      <WhyChoose />
      <FleetShowcase />
      <IndustriesServed />
      <RecentProjects />
      <CTASection />
    </>
  );
}

function Hero() {
  const hasPhoto = Boolean(images.hero.src);
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {hasPhoto ? (
        <>
          <div className="absolute inset-0 -z-10">
            <PhotoBox photo={images.hero} className="h-full w-full" priority sizes="100vw" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/10" aria-hidden />
          <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/80 to-transparent" aria-hidden />
        </>
      ) : (
        <>
          <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
          <div
            className="absolute -right-40 top-24 -z-10 hidden h-full w-[55%] skew-x-[-14deg] border-l-[6px] border-accent bg-gradient-to-b from-steel/60 to-graphite/30 lg:block"
            aria-hidden
          />
        </>
      )}

      <div className="container-x grid min-h-[100svh] grid-cols-1 items-center gap-10 pt-28 pb-20 lg:grid-cols-12 lg:pt-24">
        <div className="relative z-10 min-w-0 lg:col-span-7">
          <p className="eyebrow mb-6">
            Family-owned · {company.city}, {company.stateCode}
          </p>
          <h1 className="display text-[2.05rem] min-[400px]:text-[2.3rem] sm:text-6xl xl:text-[4.6rem]">
            Specialized Transportation.
            <span className="mt-2 block text-accent">Reliable Delivery.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
            Family-owned trucking company providing dependable specialized freight transportation from Michigan.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/quote" className="btn btn-primary text-base">
              Request a Quote <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/services" className="btn btn-ghost text-base">
              Explore Our Services
            </Link>
          </div>
        </div>

        {!hasPhoto && (
          <div className="relative min-w-0 lg:col-span-5">
            <Image
              src="/images/logo/atlas-express-mark-light.png"
              alt=""
              width={423}
              height={194}
              priority
              className="relative ml-auto w-full max-w-md drop-shadow-2xl lg:max-w-none lg:translate-x-6"
            />
            <p className="mt-10 text-center text-[0.6rem] uppercase tracking-[0.2em] text-slate lg:mt-16">
              Hero photo of an Atlas Express truck goes here
            </p>
          </div>
        )}
      </div>
      <div className="hazard absolute bottom-0 left-0 h-2 w-full" aria-hidden />
    </section>
  );
}

function StatsBar() {
  const stats = [
    { k: "B2B", label: "Built for manufacturers & industry" },
    { k: "100%", label: "Family-owned & operated" },
    { k: "MI", label: `Based in ${company.city}, Michigan` },
    { k: "1:1", label: "Direct line to the owners" },
  ];
  return (
    <section aria-label="At a glance" className="bg-coal text-white">
      <div className="container-x grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-2 py-8 lg:px-8">
            <p className="display text-4xl text-accent sm:text-5xl">{s.k}</p>
            <p className="mt-2 text-sm text-mist">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Who we are"
            title={<>A trucking partner that treats your cargo like its own.</>}
          />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-steel">
            <p>
              Atlas Express Transport is a family-owned trucking company based in {company.city}, Michigan. We
              specialize in freight that needs care and experience: industrial machinery, automotive and
              manufacturing equipment, and loads that don’t fit a standard process.
            </p>
            <p>
              With owners who are involved in every shipment, we offer what larger carriers
              often can’t — personal attention, honest communication and deliveries you can plan around.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Family-owned and operated", "Specialized cargo experience", "Professional, safety-first drivers", "One point of contact"].map(
              (t) => (
                <li key={t} className="flex items-center gap-3 font-medium">
                  <span className="flex h-6 w-6 items-center justify-center bg-accent text-white">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  {t}
                </li>
              ),
            )}
          </ul>
          <div className="mt-10">
            <ArrowLink href="/about">More about our company</ArrowLink>
          </div>
        </Reveal>
        <Reveal delay={150} className="relative">
          <PhotoBox photo={images.intro} className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="absolute -bottom-6 -left-4 hidden bg-accent px-6 py-5 text-white shadow-xl sm:block">
            <p className="display text-3xl">Macomb, MI</p>
            <p className="text-sm text-white/90">Proudly Michigan-based</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            light
            eyebrow="What we haul"
            title="Our Services"
            intro="Specialized freight transportation for businesses that need their cargo handled correctly — the first time."
          />
          <ArrowLink href="/services" light>
            All services
          </ArrowLink>
        </div>
        <ul className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 70} className="bg-ink">
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col p-8 transition-colors hover:bg-graphite"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center border border-white/15 text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="display text-3xl text-white/10">0{i + 1}</span>
                </div>
                <h3 className="display mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-mist">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
                  Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why Atlas Express"
              title="Why choose Atlas Express?"
              intro="When you hand over a load worth tens of thousands of dollars, you want to know exactly who’s moving it. With us, you do."
            />
            <Link href="/quote" className="btn btn-primary mt-10">
              Request a Quote <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </div>
        <ol className="space-y-px bg-mist lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 60} className="flex gap-6 bg-paper py-8 sm:gap-8">
              <span className="display w-12 shrink-0 text-4xl text-accent">0{i + 1}</span>
              <div>
                <h3 className="display flex items-center gap-3 text-2xl">
                  <Icon name={r.icon} className="h-5 w-5 text-steel" /> {r.title}
                </h3>
                <p className="mt-2 leading-relaxed text-steel">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FleetShowcase() {
  return (
    <section className="relative overflow-hidden bg-coal py-24 text-white sm:py-32">
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading light eyebrow="Our equipment" title="The Fleet" intro={fleet.summary} />
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="/work#fleet" light>
              View the fleet
            </ArrowLink>
            <ArrowLink href="/work" light>
              See loads we’ve hauled
            </ArrowLink>
          </div>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          {fleet.gallery.slice(0, 4).map((ph, i) => (
            <Reveal
              key={ph.label}
              delay={i * 80}
              className={`group relative overflow-hidden ${i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""}`}
            >
              <PhotoBox
                photo={ph}
                className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${i === 0 ? "aspect-[4/3] md:aspect-auto md:min-h-[28rem]" : "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[13.5rem]"}`}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5">
                <p className="display text-xl">{ph.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesServed() {
  const featured = industries.filter((i) => i.slug !== "construction");
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Who we serve"
          title="Industries Served"
          intro="We understand the schedules, equipment and expectations of the industries that keep Michigan building."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={i * 80}>
              <Link
                href={`/industries#${ind.slug}`}
                className="group relative flex h-full flex-col border-t-4 border-ink bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-accent hover:shadow-xl"
              >
                <Icon name={ind.icon} className="h-10 w-10 text-accent" />
                <h3 className="display mt-6 text-2xl">{ind.title}</h3>
                <p className="mt-3 flex-1 text-steel">{ind.short}</p>
                <ArrowRight className="mt-6 h-5 w-5 text-ink transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RecentProjects() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="On the road"
            title="Recent Projects"
            intro="A look at some of the cargo we’ve moved for our customers."
          />
          <a
            href={company.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.12em] hover:text-accent"
          >
            <InstagramIcon className="h-5 w-5 text-accent" aria-hidden /> More on Instagram <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 90}>
              <article>
                <PhotoBox photo={p.photo} className="aspect-[4/3] w-full" sizes="(min-width: 768px) 33vw, 100vw" />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-accent">{p.category}</p>
                <h3 className="display mt-2 text-2xl">{p.title}</h3>
                <p className="mt-2 text-steel">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
