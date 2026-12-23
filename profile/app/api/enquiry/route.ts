import { enquirySchema } from "../../components/cta/enquirySchema";

const TO = "hello@binoryhq.com";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request" }, { status: 400 });

  // real visitors never fill this in
  if (body.website) return Response.json({ ok: true });

  const result = enquirySchema.safeParse(body);
  if (!result.success) return Response.json({ error: "Please check your details" }, { status: 400 });

  const { name, company, email, phone, service, message } = result.data;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY is not set");
    return Response.json({ error: "Email is not set up" }, { status: 500 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? "Binory website <onboarding@resend.dev>",
      to: [TO],
      reply_to: email,
      subject: `New enquiry: ${service}`,
      text: `Name: ${name}\nCompany: ${company || "-"}\nEmail: ${email}\nPhone: ${phone || "-"}\nService: ${service}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return Response.json({ error: "Could not send" }, { status: 502 });
  }

  return Response.json({ ok: true });
}