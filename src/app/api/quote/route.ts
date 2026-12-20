import { quoteSchema } from "@/lib/schemas";
import { handleSubmission } from "@/lib/submit";

export async function POST(req: Request) {
  return handleSubmission(req, quoteSchema, "quote");
}
