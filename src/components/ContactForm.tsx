"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactInput, now } from "@/lib/schemas";
import { Honeypot, TextArea, TextField } from "./form-fields";

export function ContactForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, setValue, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { startedAt: 0, website: "" },
  });

  useEffect(() => setValue("startedAt", now()), [setValue]);

  const onSubmit = async (data: ContactInput) => {
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setDone(true);
      reset({ startedAt: now(), website: "" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  };

  if (done) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 bg-white p-8 shadow-sm">
        <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden />
        <h3 className="display text-3xl">Message sent</h3>
        <p className="text-steel">Thanks for reaching out. We’ll get back to you as soon as possible.</p>
        <button type="button" className="btn btn-dark mt-2" onClick={() => setDone(false)}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8">
      <Honeypot reg={register("website")} />
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />
      <TextField id="c-name" label="Name" required reg={register("name")} error={errors.name} autoComplete="name" />
      <TextField id="c-company" label="Company" reg={register("company")} error={errors.company} autoComplete="organization" />
      <TextField id="c-email" label="Email" type="email" required reg={register("email")} error={errors.email} autoComplete="email" />
      <TextField id="c-phone" label="Phone" type="tel" reg={register("phone")} error={errors.phone} autoComplete="tel" />
      <TextArea id="c-message" label="Message" required rows={5} className="sm:col-span-2" reg={register("message")} error={errors.message} />
      {error && <p role="alert" className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-red-800 sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {isSubmitting ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</>) : (<>Send Message <Send className="h-4 w-4" aria-hidden /></>)}
        </button>
      </div>
    </form>
  );
}
