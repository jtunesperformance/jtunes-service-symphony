import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { calculateQuote } from "./quote";
import { PRICES, type ServiceId } from "@/config/pricing";

const serviceIds = Object.keys(PRICES) as [ServiceId, ...ServiceId[]];

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(30).optional().default(""),
  suburb: z.string().trim().min(2).max(80),
  postcode: z.string().trim().regex(/^\d{4}$/, "Postcode must be 4 digits"),
  preferredContact: z.enum(["email", "phone", "sms"]),
  preferredTime: z.string().trim().max(120).optional().default(""),
  vehicle: z.record(z.string(), z.string().max(200)),
  services: z.array(z.enum(serviceIds)).min(1).max(14),
  modifications: z.record(z.string(), z.string().max(300)),
  notes: z.string().trim().max(2000).optional().default(""),
  website: z.string().max(0).optional().default(""), // honeypot
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const, duplicate: false };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const fingerprint = [data.email.toLowerCase(), data.vehicle["make"], data.vehicle["model"], [...data.services].sort().join(",")].join("|");
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { data: dup } = await supabaseAdmin
      .from("quote_enquiries")
      .select("id")
      .eq("fingerprint", fingerprint)
      .gte("created_at", since)
      .limit(1);
    if (dup && dup.length) return { ok: true as const, duplicate: true };

    const quote = calculateQuote(data.services, { compatibilityConfirmed: data.vehicle["compatibility"] === "confirmed" });
    const { error } = await supabaseAdmin.from("quote_enquiries").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      suburb: data.suburb,
      postcode: data.postcode,
      preferred_contact: data.preferredContact,
      preferred_time: data.preferredTime || null,
      vehicle: data.vehicle,
      services: data.services,
      modifications: data.modifications,
      quote_summary: JSON.parse(JSON.stringify(quote)),
      notes: data.notes || null,
      fingerprint,
    });
    if (error) {
      console.error("enquiry insert failed", error.code);
      throw new Error("We couldn't save your enquiry. Please try again.");
    }
    return { ok: true as const, duplicate: false };
  });
