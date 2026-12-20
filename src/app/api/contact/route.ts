import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { handleSubmission, readJson } from "@/lib/submit";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (body === null) return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });

  return handleSubmission(body, contactSchema, "contact", (d, ref) => ({
    subject: `Website message ${ref} from ${d.name}${d.company ? ` (${d.company})` : ""}`,
    heading: "New message from the website",
    replyTo: d.email,
    rows: [
      ["Reference", ref],
      ["Name", d.name],
      ["Company", d.company],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Message", d.message],
    ],
  }));
}
