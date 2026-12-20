import { NextResponse } from "next/server";
import type { z } from "zod";
import { MIN_FILL_MS } from "./schemas";
import { MailerNotConfigured, sendLeadEmail, type MailAttachment, type Row } from "./mailer";

const SEND_FAILED =
  "Sorry, we couldn’t send your request right now. Please call (586) 246-5821 or email operations@atlasexpresstransport.com.";

export type EmailSpec = { subject: string; heading: string; replyTo: string; rows: Row[] };

/**
 * Validates a form submission, applies the spam checks and emails it to the company mailbox.
 * Never reports success unless the email was actually handed to the mail server.
 */
export async function handleSubmission<T extends z.ZodType>(
  body: unknown,
  schema: T,
  kind: string,
  toEmail: (data: z.infer<T>, reference: string) => EmailSpec,
  attachments: MailAttachment[] = [],
) {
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
  try {
    await sendLeadEmail({ ...toEmail(parsed.data, reference), attachments });
  } catch (e) {
    const why = e instanceof MailerNotConfigured ? "mailer not configured" : e instanceof Error ? e.message : "unknown";
    console.error(`[${kind}] ${reference} email failed: ${why}`);
    return NextResponse.json({ ok: false, error: SEND_FAILED }, { status: 502 });
  }

  return NextResponse.json({ ok: true, reference });
}

/** Reads a JSON request body, or null when it isn't valid JSON. */
export async function readJson(req: Request): Promise<unknown | null> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
