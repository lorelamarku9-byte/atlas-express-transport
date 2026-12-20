"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/content/site";
import { PhotoBox } from "./ui";

/** Photo grid with an accessible lightbox (only for slots that have real photos). */
export function FleetGallery({ photos }: { photos: Photo[] }) {
  const real = photos.filter((p) => p.src);
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => {
    dialogRef.current?.close();
    setIndex(null);
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + real.length) % real.length)),
    [real.length],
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

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 [&>li:last-child:nth-child(odd)]:col-span-2 md:[&>li:last-child:nth-child(odd)]:col-span-1">
        {photos.map((p, i) => {
          // First photo is tall (2 cells); stretch the last one so the 3-column grid has no gaps.
          const rem = (photos.length + 1) % 3;
          const last = i === photos.length - 1 && i > 0;
          const tall = i === 0 ? "md:row-span-2" : last && rem === 1 ? "md:col-span-3" : last && rem === 2 ? "md:col-span-2" : "";
          const wide = last && rem !== 0;
          const realIdx = real.indexOf(p);
          return (
            <li key={p.label} className={tall}>
              {p.src ? (
                <button
                  type="button"
                  onClick={() => open(realIdx)}
                  className="group relative block h-full w-full"
                  aria-label={`View larger: ${p.alt}`}
                >
                  <PhotoBox photo={p} className={`h-full w-full ${i === 0 ? "aspect-[4/5]" : wide ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"}`} sizes="(min-width: 768px) 33vw, 50vw" />
                  <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/30" />
                </button>
              ) : (
                <PhotoBox photo={p} className={`h-full w-full ${i === 0 ? "aspect-[4/5]" : wide ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"}`} />
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/90"
        aria-label="Photo viewer"
      >
        {index !== null && real[index]?.src && (
          <div className="relative h-[85vh] w-[92vw] max-w-6xl">
            <Image src={real[index].src!} alt={real[index].alt} fill sizes="92vw" className="object-contain" />
            <button onClick={close} className="absolute top-2 right-2 bg-ink/80 p-2 text-white" aria-label="Close">
              <X className="h-6 w-6" />
            </button>
            {real.length > 1 && (
              <>
                <button onClick={() => step(-1)} className="absolute top-1/2 left-2 -translate-y-1/2 bg-ink/80 p-2 text-white" aria-label="Previous photo">
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button onClick={() => step(1)} className="absolute top-1/2 right-2 -translate-y-1/2 bg-ink/80 p-2 text-white" aria-label="Next photo">
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
