import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema, type EnquiryInput } from "./enquiry-schema";

export type EnquiryResult = { ok: true } | { ok: false; message: string };

const OWNER_EMAIL = "teamvybecreatives@gmail.com";
const optional = (value: string) => value.trim() || null;

// Sliding-window IP rate limiter (max 5 submissions per 10 minutes per IP in warm function instance)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  if (rateLimitMap.size > 500) {
    for (const [key, list] of rateLimitMap.entries()) {
      if (list.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) rateLimitMap.delete(key);
    }
  }
  return false;
}

function formatEnquiryText(data: EnquiryInput, submittedAt: string, submissionId?: string): string {
  return [
    "A new project enquiry was submitted through the Vybe Creatives website.",
    "",
    ...(submissionId ? [`Submission ID: ${submissionId}`] : []),
    `Submitted At: ${submittedAt}`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone.trim() || "Not provided"}`,
    `Company / Brand: ${data.company.trim() || "Not provided"}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget.trim() || "Not provided"}`,
    `Timeline: ${data.timeline.trim() || "Not provided"}`,
    "",
    "Project Details:",
    data.projectDetails.trim(),
  ].join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatEnquiryHtml(data: EnquiryInput, submittedAt: string, submissionId?: string): string {
  const rows: Array<[string, string]> = [
    ...(submissionId ? [["Submission ID", submissionId] as [string, string]] : []),
    ["Submitted At", submittedAt],
    ["Name", data.fullName],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone.trim() || "Not provided"],
    ["Company / Brand", data.company.trim() || "Not provided"],
    ["Service", data.service],
    ["Budget", data.budget.trim() || "Not provided"],
    ["Timeline", data.timeline.trim() || "Not provided"],
  ];

  const tableRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #2a2623;color:#a89f96;font-size:13px;width:160px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #2a2623;color:#f4efe6;font-size:14px;">${escapeHtml(val)}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;background:#161412;color:#f4efe6;padding:28px;border-radius:6px;">
      <h2 style="margin:0 0 16px;color:#ff6a00;font-size:20px;">New Website Enquiry — Vybe Creatives</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">${tableRows}</table>
      <div style="padding:14px;background:#1f1c19;border-left:3px solid #ff6a00;border-radius:4px;">
        <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#ff9640;">Project Details</p>
        <p style="margin:0;white-space:pre-wrap;line-height:1.6;font-size:14px;color:#f4efe6;">${escapeHtml(data.projectDetails.trim())}</p>
      </div>
    </div>
  `;
}

async function sendViaResend(
  data: EnquiryInput,
  text: string,
  html: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env["RESEND_API_KEY"]?.trim();
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY missing" };

  const fromEmail = process.env["RESEND_FROM_EMAIL"]?.trim() || "Vybe Creatives <onboarding@resend.dev>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [OWNER_EMAIL],
      reply_to: data.email,
      subject: `New Website Enquiry — Vybe Creatives (${data.service})`,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    return { ok: false, error: `Resend HTTP ${response.status}: ${body}` };
  }

  return { ok: true };
}

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }): Promise<EnquiryResult> => {
    // Silent honeypot exit for automated spam bots
    if (data.trap?.trim()) return { ok: true };

    const { getRequestHeader, getRequestIP } = await import("@tanstack/react-start/server");
    const clientIp =
      getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ||
      getRequestHeader("x-real-ip")?.trim() ||
      getRequestIP() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return {
        ok: false,
        message: "Too many enquiries sent recently. Please wait a few minutes or email teamvybecreatives@gmail.com directly.",
      };
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    }) + " IST";

    let submissionId: string | undefined;

    if (process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: saved, error } = await supabaseAdmin
          .from("project_enquiries")
          .insert({
            full_name: data.fullName,
            email: data.email,
            phone: optional(data.phone),
            company: optional(data.company),
            service: data.service,
            budget: optional(data.budget),
            timeline: optional(data.timeline),
            project_details: data.projectDetails,
          })
          .select("id")
          .single();

        if (error) {
          console.warn("Supabase enquiry storage warning:", error.message);
        } else if (saved?.id) {
          submissionId = saved.id;
        }
      } catch (err) {
        console.warn("Supabase enquiry storage skipped:", err instanceof Error ? err.message : String(err));
      }
    }

    const text = formatEnquiryText(data, submittedAt, submissionId);
    const html = formatEnquiryHtml(data, submittedAt, submissionId);

    // 1. Primary delivery: Resend API (when RESEND_API_KEY is configured)
    if (process.env["RESEND_API_KEY"]?.trim()) {
      const resendResult = await sendViaResend(data, text, html);
      if (resendResult.ok) return { ok: true };
      console.error("Resend delivery failed:", resendResult.error);
      return {
        ok: false,
        message: `We couldn’t deliver your enquiry right now. Please try again or email ${OWNER_EMAIL} directly.`,
      };
    }

    // 2. Fallback delivery: Lovable email gateway (when LOVABLE_API_KEY is configured)
    if (process.env["LOVABLE_API_KEY"]?.trim()) {
      try {
        await notifyOwner(
          {
            subject: `New Website Enquiry — Vybe Creatives (${data.service})`,
            text,
            replyTo: data.email,
          },
          {
            apiKey: process.env["LOVABLE_API_KEY"],
            idempotencyKey: submissionId
              ? `project-enquiry-${submissionId}`
              : `project-enquiry-${Date.now()}-${data.email}`,
          },
        );
        return { ok: true };
      } catch (err) {
        console.error("Lovable email delivery failed:", err instanceof Error ? err.message : String(err));
        return {
          ok: false,
          message: `We couldn’t deliver your enquiry right now. Please try again or email ${OWNER_EMAIL} directly.`,
        };
      }
    }

    // 3. No email provider configured — never fake success
    console.error("Enquiry email delivery failed: neither RESEND_API_KEY nor LOVABLE_API_KEY is configured.");
    return {
      ok: false,
      message: `Enquiry email delivery is not configured on the server yet. Please email ${OWNER_EMAIL} directly.`,
    };
  });
