import emailjs from "@emailjs/browser";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;
const notifyTemplate = process.env.NEXT_PUBLIC_EMAILJS_NOTIFY_TEMPLATE!;
const replyTemplate = process.env.NEXT_PUBLIC_EMAILJS_REPLY_TEMPLATE!;

// emails the Binory team
export const notifyTeam = (subject: string, fromEmail: string, details: Record<string, string>) =>
  emailjs.send(
    serviceId,
    notifyTemplate,
    { subject, reply_to: fromEmail, details: Object.entries(details).map(([k, v]) => `${k}: ${v || "-"}`).join("\n") },
    { publicKey },
  );

// confirmation to the client; no typed text is included, so it can't be used to send spam content
export async function confirmToClient(email: string) {
  await new Promise((resolve) => setTimeout(resolve, 1100)); // EmailJS allows 1 request per second
  await emailjs.send(serviceId, replyTemplate, { to_email: email }, { publicKey });
}