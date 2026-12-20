import { NextResponse } from "next/server";
import { ACCEPTED_FILES, MAX_FILES, MAX_TOTAL_MB, quoteSchema } from "@/lib/schemas";
import { handleSubmission } from "@/lib/submit";
import type { MailAttachment } from "@/lib/mailer";

const allowed = new Set(ACCEPTED_FILES.split(",").map((e) => e.trim().toLowerCase()));
const ext = (name: string) => (name.includes(".") ? name.slice(name.lastIndexOf(".")).toLowerCase() : "");

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = JSON.parse(String(form.get("payload") ?? ""));
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const files = form.getAll("files").filter((f): f is File => typeof f === "object" && f !== null && "arrayBuffer" in f);
  const total = files.reduce((n, f) => n + f.size, 0);
  if (files.length > MAX_FILES || total > MAX_TOTAL_MB * 1024 * 1024) {
    return NextResponse.json(
      {
        ok: false,
        error: `Attachments are limited to ${MAX_FILES} files and ${MAX_TOTAL_MB} MB in total. Please remove some files and email larger ones to operations@atlasexpresstransport.com.`,
      },
      { status: 413 },
    );
  }
  if (files.some((f) => !allowed.has(ext(f.name)))) {
    return NextResponse.json(
      { ok: false, error: "Please attach only images, PDF, Word or Excel files." },
      { status: 415 },
    );
  }

  const attachments: MailAttachment[] = await Promise.all(
    files.map(async (f) => ({
      filename: f.name.slice(0, 200),
      content: Buffer.from(await f.arrayBuffer()),
      contentType: f.type || undefined,
    })),
  );

  return handleSubmission(
    body,
    quoteSchema,
    "quote",
    (d, ref) => ({
      subject: `Quote request ${ref}: ${d.company} | ${d.pickup} → ${d.delivery}`,
      heading: "New quote request from the website",
      replyTo: d.email,
      rows: [
        ["Reference", ref],
        ["Company", d.company],
        ["Contact name", d.contactName],
        ["Email", d.email],
        ["Phone", d.phone],
        ["Pickup", d.pickup],
        ["Delivery", d.delivery],
        ["Cargo type", d.cargoType],
        ["Preferred trailer", d.trailerType],
        ["Dimensions", d.dimensions],
        ["Weight", d.weight],
        ["Number of items", d.items],
        ["Pickup date", d.pickupDate],
        ["Special requirements", d.requirements],
        ["Notes", d.notes],
        ["Attachments", attachments.length ? attachments.map((a) => a.filename).join(", ") : "None"],
      ],
    }),
    attachments,
  );
}
