import { enquirySchema } from "@/lib/enquiry-schema";
import { site } from "@/lib/site";

// Sends enquiries by email through Resend (https://resend.com) when RESEND_API_KEY is set.
// Env vars: RESEND_API_KEY, ENQUIRY_TO (defaults to the business inbox), ENQUIRY_FROM.
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, errors: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const e = parsed.data;
  if (e.website) return Response.json({ ok: true }); // bot

  const text = [
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    `Email: ${e.email}`,
    `Looking for: ${e.need}`,
    ...(e.timeframe ? [`Timeframe: ${e.timeframe}`] : []),
    ...(e.suburb ? [`Suburb: ${e.suburb}`] : []), // only asked on the suburb pages
    "",
    e.message || "(no message)",
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Never tell a real visitor their enquiry was sent when it went nowhere.
    if (process.env.NODE_ENV === "production") {
      console.error("[enquiry] RESEND_API_KEY not set; enquiry NOT delivered");
      return Response.json({ ok: false, error: `We couldn't send that just now. Please call us on ${site.phone}.` }, { status: 503 });
    }
    console.info("[enquiry] RESEND_API_KEY not set; enquiry received:\n" + text);
    return Response.json({ ok: true, delivered: false });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? `SmartCity website <enquiries@${new URL(site.url).hostname}>`,
      to: [process.env.ENQUIRY_TO ?? site.email],
      reply_to: e.email,
      subject: `New enquiry: ${e.need} – ${e.name}`,
      text,
    }),
  });
  if (!res.ok) {
    console.error("[enquiry] send failed", res.status, await res.text());
    return Response.json({ ok: false, error: "We couldn't send that just now. Please call us." }, { status: 502 });
  }
  return Response.json({ ok: true, delivered: true });
}
