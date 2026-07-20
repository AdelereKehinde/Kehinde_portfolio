"use server";

import nodemailer from "nodemailer";

interface SendEmailResult {
  success: boolean;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendEmail(formData: FormData): Promise<SendEmailResult> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !message) {
    return { success: false, error: "All fields are required" };
  }

  if (!email.includes("@")) {
    return { success: false, error: "Invalid email address" };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

  try {
    await transporter.verify();
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || "adelerekehinde01@gmail.com",
      replyTo: email,
      subject: `New portfolio inquiry from ${name}`,
      text: `New portfolio inquiry\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; background: #0f172a; padding: 24px; color: #e2e8f0;">
          <div style="max-width: 640px; margin: 0 auto; background: #111827; border: 1px solid #334155; border-radius: 16px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #2563eb, #7c3aed); padding: 24px 28px;">
              <h2 style="margin: 0; font-size: 22px; color: #ffffff;">New Portfolio Inquiry</h2>
              <p style="margin: 8px 0 0; color: #dbeafe; font-size: 14px;">You received a new message from your contact form.</p>
            </div>
            <div style="padding: 28px;">
              <p style="margin: 0 0 16px; font-size: 15px; color: #cbd5e1;">A visitor has shared the following details:</p>
              <div style="background: #1f2937; border: 1px solid #374151; border-radius: 12px; padding: 16px; margin-bottom: 14px;">
                <p style="margin: 0 0 6px; color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em;">Name</p>
                <p style="margin: 0; color: #f8fafc; font-size: 15px;">${safeName}</p>
              </div>
              <div style="background: #1f2937; border: 1px solid #374151; border-radius: 12px; padding: 16px; margin-bottom: 14px;">
                <p style="margin: 0 0 6px; color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em;">Email</p>
                <p style="margin: 0; color: #f8fafc; font-size: 15px;">${safeEmail}</p>
              </div>
              <div style="background: #1f2937; border: 1px solid #374151; border-radius: 12px; padding: 16px;">
                <p style="margin: 0 0 8px; color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em;">Message</p>
                <div style="margin: 0; color: #e2e8f0; font-size: 15px; line-height: 1.6;">${safeMessage}</div>
              </div>
              <p style="margin: 20px 0 0; color: #64748b; font-size: 13px;">Reply directly to this email to respond to ${safeName}.</p>
            </div>
          </div>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: `Failed to send message. ${message}` };
  }
}
