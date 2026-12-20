import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

const base =
  "w-full border border-mist bg-white px-4 py-3 text-ink placeholder:text-slate/80 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-600";

type Common = {
  id: string;
  label: string;
  error?: FieldError;
  required?: boolean;
  hint?: string;
  className?: string;
};

function Wrap({ id, label, error, required, hint, className = "", children }: Common & { children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {required && <span className="text-accent" aria-hidden>*</span>}
        {!required && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-slate">{hint}</p>}
      {error?.message && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-700">{error.message}</p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: FieldError, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export function TextField({
  reg, type = "text", placeholder, autoComplete, ...c
}: Common & { reg: UseFormRegisterReturn; type?: string; placeholder?: string; autoComplete?: string }) {
  return (
    <Wrap {...c}>
      <input
        id={c.id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={c.error ? true : undefined}
        aria-required={c.required || undefined}
        aria-describedby={describedBy(c.id, c.error, c.hint)}
        className={base}
        {...reg}
      />
    </Wrap>
  );
}

export function TextArea({ reg, placeholder, rows = 4, ...c }: Common & { reg: UseFormRegisterReturn; placeholder?: string; rows?: number }) {
  return (
    <Wrap {...c}>
      <textarea
        id={c.id}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={c.error ? true : undefined}
        aria-required={c.required || undefined}
        aria-describedby={describedBy(c.id, c.error, c.hint)}
        className={base}
        {...reg}
      />
    </Wrap>
  );
}

export function SelectField({ reg, options, ...c }: Common & { reg: UseFormRegisterReturn; options: string[] }) {
  return (
    <Wrap {...c}>
      <select
        id={c.id}
        aria-invalid={c.error ? true : undefined}
        aria-required={c.required || undefined}
        aria-describedby={describedBy(c.id, c.error, c.hint)}
        className={`${base} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23555%22 stroke-width=%223%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10`}
        {...reg}
      >
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Wrap>
  );
}

/** Visually hidden honeypot; bots fill it, people never see it. */
export function Honeypot({ reg }: { reg: UseFormRegisterReturn }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website">Website</label>
      <input id="website" type="text" tabIndex={-1} autoComplete="off" {...reg} />
    </div>
  );
}

export function FormSection({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-mist pt-8 first-of-type:border-0 first-of-type:pt-0">
      <legend className="float-left mb-6 flex w-full items-center gap-3">
        <span className="display flex h-9 w-9 items-center justify-center bg-ink text-base text-white">{step}</span>
        <span className="display text-2xl">{title}</span>
      </legend>
      <div className="clear-both grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
