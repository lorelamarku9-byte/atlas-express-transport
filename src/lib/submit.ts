import { NextResponse } from "next/server";
import type { z } from "zod";
import { MIN_FILL_MS } from "./schemas";

/**
 * Shared mock handler for form submissions.
 * Phase 2: replace the console.log with email delivery (e.g. Resend / SMTP) and/or CRM storage.
 */
export async function handleSubmission<T extends z.ZodType>(req: Request, schema: T, kind: string) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data as { website?: string; startedAt: number };
  if (data.website || Date.now() - data.startedAt < MIN_FILL_MS) {
    // Looks automated. Reject without revealing why.
    return NextResponse.json({ ok: false, error: "Submission could not be accepted." }, { status: 400 });
  }

  const reference = `AX-${Date.now().toString(36).toUpperCase()}`;
  // TODO Phase 2: send to the company's business email and store securely.
  console.log(`[mock ${kind} submission] ${reference}`, { ...(parsed.data as object), website: undefined });

  return NextResponse.json({ ok: true, reference });
}
