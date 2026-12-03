import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(100),
  phone: z.string().trim().min(8, "Please enter a phone number we can reach you on").max(20),
  email: z.string().trim().email("Please enter a valid email").max(200),
  need: z.string().trim().min(1, "Choose what you're after").max(80),
  timeframe: z.string().trim().max(40).optional().default(""),
  suburb: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  consent: z.literal("on", { message: "Please agree so we can contact you" }),
  website: z.string().max(0).optional().default(""), // honeypot: must stay empty
});

export type Enquiry = z.infer<typeof enquirySchema>;
