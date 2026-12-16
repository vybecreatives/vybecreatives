import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema } from "./enquiry-schema";

export type EnquiryResult = { ok: true } | { ok: false; message: string };

const optional = (value: string) => value.trim() || null;

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }): Promise<EnquiryResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: saved, error } = await supabaseAdmin.from("project_enquiries").insert({
      full_name: data.fullName,
      email: data.email,
      phone: optional(data.phone),
      company: optional(data.company),
      service: data.service,
      budget: optional(data.budget),
      timeline: optional(data.timeline),
      project_details: data.projectDetails,
    }).select("id").single();

    if (error || !saved) {
      console.error("Project enquiry storage failed", error?.message ?? "No submission ID returned");
      return { ok: false, message: "We couldn’t save your enquiry. Please try again or email teamvybecreatives@gmail.com." };
    }

    if (data.trap?.trim()) return { ok: true };

    try {
      await notifyOwner({
        subject: "New Vybe Creatives project enquiry",
        text: [
          "A new project enquiry was submitted through the Vybe Creatives website.",
          "",
          `Submission ID: ${saved.id}`,
          `Name: ${data.fullName}`,
          `Email: ${data.email}`,
          `Phone / WhatsApp: ${data.phone || "Not provided"}`,
          `Company / Brand: ${data.company || "Not provided"}`,
          `Service: ${data.service}`,
          `Budget: ${data.budget || "Not provided"}`,
          `Timeline: ${data.timeline || "Not provided"}`,
          "",
          "Project details:",
          data.projectDetails,
        ].join("\n"),
        replyTo: data.email,
      }, {
        apiKey: process.env["LOVABLE_API_KEY"] ?? "",
        idempotencyKey: `project-enquiry-${saved.id}`,
      });
    } catch {
      console.warn("Enquiry saved, but the owner notification could not be completed");
    }

    return { ok: true };
  });
