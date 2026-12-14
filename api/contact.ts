import type { IncomingMessage, ServerResponse } from "node:http";
import nodemailer from "nodemailer";
import { z } from "zod";

// Vercel serverless function: emails contact-form submissions via Gmail SMTP.
// Required env vars (set in Vercel → Project → Settings → Environment Variables):
//   GMAIL_USER          – the Gmail address that sends the mail
//   GMAIL_APP_PASSWORD  – a 16-character Google App Password for that account
//   CONTACT_TO_EMAIL    – (optional) where to deliver; defaults to GMAIL_USER

type VercelRequest = IncomingMessage & { body?: unknown };
type VercelResponse = ServerResponse & {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
};

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(5000),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid data provided" });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO_EMAIL } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD not set");
    return res.status(500).json({ message: "Email is not configured" });
  }

  const { name, email, subject, message } = parsed.data;
  // Strip line breaks so user input can't break the email headers.
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: CONTACT_TO_EMAIL || GMAIL_USER,
      replyTo: { name: oneLine(name), address: email },
      subject: `[Portfolio] ${oneLine(subject)}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    });
    return res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("Contact form: failed to send email", error);
    return res.status(500).json({ message: "Failed to send message" });
  }
}
