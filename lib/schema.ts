import { z } from "zod";

export const PROPERTY_TYPES = ["", "apartment", "house", "building", "mixed", "portfolio"] as const;

const phoneRe = /^\+?[\d][\d\s().-]{6,19}$/;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "required").max(120, "required"),
  email: z.string().trim().email("email").max(160, "email"),
  phone: z.string().trim().regex(phoneRe, "phone"),
  city: z.string().trim().min(2, "required").max(120, "required"),
  address: z.string().trim().max(200).optional().default(""),
  propertyType: z.enum(PROPERTY_TYPES).optional().default(""),
  units: z
    .string()
    .trim()
    .max(6)
    .regex(/^\d*$/, "units")
    .optional()
    .default(""),
  message: z.string().trim().max(2000).optional().default(""),
  consent: z.literal(true, { message: "consent" }),
  locale: z.enum(["nl", "en"]).default("nl"),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
export type ErrorCode = "required" | "email" | "phone" | "consent" | "units";
