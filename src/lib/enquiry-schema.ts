import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().max(60),
  company: z.string().trim().max(120),
  service: z.string().trim().min(1, "Please choose a service."),
  budget: z.string().trim().max(120),
  timeline: z.string().trim().max(120),
  projectDetails: z.string().trim().min(20, "Tell us a little more about your project (at least 20 characters).").max(3000),
  trap: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
