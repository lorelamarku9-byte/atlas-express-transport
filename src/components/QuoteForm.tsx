"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { postForm } from "@/lib/post";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, FileUp, Loader2, Paperclip, X } from "lucide-react";
import { cargoTypes, services } from "@/content/site";
import { ACCEPTED_FILES, MAX_FILES, MAX_TOTAL_MB, quoteSchema, type QuoteInput, now } from "@/lib/schemas";
import { FormSection, Honeypot, SelectField, TextArea, TextField } from "./form-fields";

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "success"; reference: string };

export function QuoteForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { startedAt: 0, website: "", cargoType: "" },
  });

  useEffect(() => {
    setValue("startedAt", now());
    // Pre-select cargo type when arriving from a service page (/quote?service=slug).
    const slug = new URLSearchParams(window.location.search).get("service");
    const svc = services.find((s) => s.slug === slug);
    if (svc) setValue("cargoType", svc.title);
  }, [setValue]);

  const onFiles = (list: FileList | null) => {
    if (!list) return;
    setFileError(null);
    const next = [...files];
    let total = next.reduce((n, f) => n + f.size, 0);
    for (const f of Array.from(list)) {
      if (next.length >= MAX_FILES) {
        setFileError(`You can attach up to ${MAX_FILES} files.`);
        break;
      }
      if (total + f.size > MAX_TOTAL_MB * 1024 * 1024) {
        setFileError(
          `${f.name} would go over the ${MAX_TOTAL_MB} MB total. Please email larger files to operations@atlasexpresstransport.com.`,
        );
        continue;
      }
      total += f.size;
      next.push(f);
    }
    setFiles(next);
  };

  const onSubmit = async (data: QuoteInput) => {
    setStatus({ kind: "idle" });
    try {
      const body = new FormData();
      body.append("payload", JSON.stringify(data));
      files.forEach((f) => body.append("files", f, f.name));
      const json = await postForm("/api/quote", body);
      if (!json.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus({ kind: "success", reference: json.reference ?? "" });
      reset({ startedAt: now(), website: "", cargoType: "" });
      setFiles([]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setStatus({ kind: "error", message: e instanceof Error ? e.message : "Something went wrong." });
    }
  };

  if (status.kind === "success") {
    return (
      <div role="status" className="border-t-4 border-accent bg-white p-10 text-center shadow-sm sm:p-14">
        <CheckCircle2 className="mx-auto h-16 w-16 text-accent" aria-hidden />
        <h2 className="display mt-6 text-4xl">Quote request received</h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-steel">
          Thank you. Our team will review your shipment details and get back to you shortly — usually within one
          business day.
        </p>
        <p className="mt-6 text-sm text-slate">
          Reference: <span className="font-mono font-semibold text-ink">{status.reference}</span>
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn btn-dark mt-8">
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-10 bg-white p-6 shadow-sm sm:p-10">
      <Honeypot reg={register("website")} />
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

      <FormSection step="1" title="Your information">
        <TextField id="company" label="Company name" required reg={register("company")} error={errors.company} autoComplete="organization" />
        <TextField id="contactName" label="Contact person" required reg={register("contactName")} error={errors.contactName} autoComplete="name" />
        <TextField id="email" label="Email address" type="email" required reg={register("email")} error={errors.email} autoComplete="email" />
        <TextField id="phone" label="Phone number" type="tel" required reg={register("phone")} error={errors.phone} autoComplete="tel" />
      </FormSection>

      <FormSection step="2" title="Shipment details">
        <TextField id="pickup" label="Pickup location" required placeholder="City, State or ZIP" reg={register("pickup")} error={errors.pickup} />
        <TextField id="delivery" label="Delivery location" required placeholder="City, State or ZIP" reg={register("delivery")} error={errors.delivery} />
        <SelectField id="cargoType" label="Cargo type" required options={cargoTypes} reg={register("cargoType")} error={errors.cargoType} />
        <TextField id="pickupDate" label="Desired pickup date" type="date" reg={register("pickupDate")} error={errors.pickupDate} />
        <TextField id="dimensions" label="Cargo dimensions (L × W × H)" placeholder="e.g. 12 ft × 8 ft × 9 ft" reg={register("dimensions")} error={errors.dimensions} />
        <TextField id="weight" label="Cargo weight" placeholder="e.g. 18,000 lbs" reg={register("weight")} error={errors.weight} />
        <TextField id="items" label="Number of items / pieces" type="number" placeholder="e.g. 2" reg={register("items")} error={errors.items} />
        <SelectField id="trailerType" label="Preferred trailer" options={["53' Open Flatbed", "53' Flatbed Conestoga", "53' Step-Deck Conestoga", "Not sure — recommend one"]} reg={register("trailerType")} error={errors.trailerType} />
        <TextArea id="requirements" label="Additional requirements" className="sm:col-span-2" placeholder="Tarping, loading equipment on site, delivery appointment, permits…" reg={register("requirements")} error={errors.requirements} />
      </FormSection>

      <FormSection step="3" title="Photos, specs & notes">
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-ink">
            Cargo photos or specifications <span className="font-normal text-slate">(optional)</span>
          </span>
          <label
            htmlFor="attachments"
            className="flex cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed border-mist bg-paper px-6 py-8 text-center transition-colors hover:border-accent focus-within:border-accent"
          >
            <FileUp className="h-8 w-8 text-accent" aria-hidden />
            <span className="font-semibold">Click to upload files</span>
            <span className="text-xs text-slate">Images, PDF, Word or Excel · up to {MAX_TOTAL_MB} MB in total · max {MAX_FILES} files</span>
            <input
              id="attachments"
              type="file"
              multiple
              accept={ACCEPTED_FILES}
              className="sr-only"
              onChange={(e) => {
                setFileError(null);
                onFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
          {fileError && <p role="alert" className="mt-2 text-sm text-red-700">{fileError}</p>}
          {files.length > 0 && (
            <ul className="mt-3 space-y-2">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 bg-paper px-3 py-2 text-sm">
                  <span className="flex min-w-0 items-center gap-2">
                    <Paperclip className="h-4 w-4 shrink-0 text-steel" aria-hidden />
                    <span className="truncate">{f.name}</span>
                    <span className="shrink-0 text-slate">({(f.size / 1024 / 1024).toFixed(1)} MB)</span>
                  </span>
                  <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`} className="text-steel hover:text-red-700">
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <TextArea id="notes" label="Additional notes" className="sm:col-span-2" rows={3} reg={register("notes")} error={errors.notes} />
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-steel">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--color-accent)]" aria-invalid={errors.consent ? true : undefined} {...register("consent")} />
            <span>
              I agree that Atlas Express Transport may contact me about this quote request, as described in the{" "}
              <a href="/privacy" className="underline hover:text-accent">Privacy Policy</a>. <span className="text-accent" aria-hidden>*</span>
            </span>
          </label>
          {errors.consent?.message && <p role="alert" className="mt-1 text-sm text-red-700">{errors.consent.message}</p>}
        </div>
      </FormSection>

      {status.kind === "error" && (
        <p role="alert" className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-red-800">{status.message}</p>
      )}

      <div className="flex flex-col items-start gap-4 border-t border-mist pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate"><span className="text-accent">*</span> Required fields</p>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full text-base disabled:opacity-60 sm:w-auto">
          {isSubmitting ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</>) : (<>Request Your Transportation Quote <ArrowRight className="h-5 w-5" aria-hidden /></>)}
        </button>
      </div>
    </form>
  );
}
