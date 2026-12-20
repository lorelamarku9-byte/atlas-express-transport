"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { workCategories, type WorkCategory, type WorkPhoto } from "@/content/site";

type Filter = "All" | WorkCategory;

/** Captioned photo grid of real loads, with category filters and a lightbox. */
export function WorkGallery({ photos }: { photos: WorkPhoto[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shown = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index !== null ? shown[index] : null;

  return (
    <>
      <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
        {(["All", ...workCategories] as Filter[]).map((c) => {
          const count = c === "All" ? photos.length : photos.filter((p) => p.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`border px-4 py-2 text-sm font-semibold transition-colors ${
                active ? "border-ink bg-ink text-white" : "border-mist bg-white text-ink hover:border-accent hover:text-accent"
              }`}
            >
              {c} <span className={active ? "text-mist" : "text-slate"}>({count})</span>
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.src}>
            <figure className="flex h-full flex-col bg-white shadow-sm">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-coal"
                aria-label={`View larger: ${p.label}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden />
                </span>
              </button>
              <figcaption className="flex flex-1 flex-col border-t-4 border-accent p-5">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{p.category}</span>
                <span className="display mt-2 text-xl">{p.label}</span>
                <span className="mt-2 text-sm leading-relaxed text-steel">{p.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/90"
        aria-label="Photo viewer"
      >
        {current && (
          <figure className="relative flex h-[90vh] w-[94vw] max-w-6xl flex-col">
            <div className="relative flex-1">
              <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
            </div>
            <figcaption className="bg-ink/90 px-5 py-4 text-white">
              <span className="display text-lg">{current.label}</span>
              <span className="mt-1 block text-sm text-mist">{current.caption}</span>
            </figcaption>
            <button onClick={close} className="absolute top-2 right-2 bg-ink/80 p-2 text-white" aria-label="Close">
              <X className="h-6 w-6" />
            </button>
            {shown.length > 1 && (
              <>
                <button onClick={() => step(-1)} className="absolute top-[45%] left-2 -translate-y-1/2 bg-ink/80 p-2 text-white" aria-label="Previous photo">
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button onClick={() => step(1)} className="absolute top-[45%] right-2 -translate-y-1/2 bg-ink/80 p-2 text-white" aria-label="Next photo">
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
