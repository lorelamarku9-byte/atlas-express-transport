import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(30)
  .regex(/^[0-9+().\-\s]+$/, "Enter a valid phone number");

/** Anti-spam fields shared by both forms (honeypot + time-to-submit). */
const antiSpam = {
  website: z.string().max(0).optional(), // honeypot: must stay empty
  startedAt: z.number().int().positive(),
};

export const quoteSchema = z.object({
  company: z.string().trim().min(2, "Company name is required").max(120),
  contactName: z.string().trim().min(2, "Contact name is required").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  phone,
  pickup: z.string().trim().min(3, "Pickup location is required").max(200),
  delivery: z.string().trim().min(3, "Delivery location is required").max(200),
  cargoType: z.string().trim().min(1, "Select a cargo type"),
  trailerType: z.string().trim().max(60).optional().or(z.literal("")),
  dimensions: z.string().trim().max(200).optional().or(z.literal("")),
  weight: z.string().trim().max(100).optional().or(z.literal("")),
  items: z.string().trim().max(20).optional().or(z.literal("")),
  pickupDate: z.string().trim().optional().or(z.literal("")),
  requirements: z.string().trim().max(2000).optional().or(z.literal("")),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  attachments: z.array(z.string().max(200)).max(10).optional(), // file names only in the prototype
  consent: z.literal(true, { message: "Please agree so we can contact you about your quote" }),
  ...antiSpam,
});
export type QuoteInput = z.infer<typeof quoteSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email address"),
  phone: phone.optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write a short message").max(3000),
  ...antiSpam,
});
export type ContactInput = z.infer<typeof contactSchema>;

export const MIN_FILL_MS = 3000;
export const MAX_FILE_MB = 10;
export const ACCEPTED_FILES = ".jpg,.jpeg,.png,.webp,.heic,.pdf,.doc,.docx,.xls,.xlsx";

/** Timestamp helper (kept out of components for the React purity lint rule). */
export const now = () => Date.now();
