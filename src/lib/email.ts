// src/lib/email.ts
import "server-only";
import nodemailer from "nodemailer";

const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const EMAIL_FROM = process.env.EMAIL_FROM || `Custom Name Tracing <${SMTP_USER}>`;

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter(): ReturnType<typeof nodemailer.createTransport> {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
  return transporter;
}

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ sent: boolean }> {
  if (!SMTP_USER || !SMTP_PASS) {
    console.warn("[email] SMTP not configured; skipping send to", to);
    return { sent: false };
  }

  try {
    await getTransporter().sendMail({
      from: EMAIL_FROM,
      to,
      subject,
      html,
    });
    return { sent: true };
  } catch (error) {
    console.error("[email] send failed:", error);
    return { sent: false };
  }
}

export function generateWelcomeEmail(): { subject: string; html: string } {
  const subject = "Your free Top 100 baby names checklist";
  const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#fffbeb;">
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1c1917;">
    <h1 style="font-size:22px;margin:0 0 12px;color:#0d9488;">Welcome to Custom Name Tracing</h1>
    <p style="font-size:16px;line-height:1.5;margin:0 0 16px;">
      Thanks for subscribing. Your free Top 100 baby names checklist is on its way.
    </p>
    <p style="font-size:16px;line-height:1.5;margin:0 0 16px;">
      While you wait, try the name tracing generator to print a worksheet for any name in seconds.
    </p>
    <a href="https://customnametracing.com/en/name-tracing" style="display:inline-block;background:#0d9488;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:9999px;font-weight:bold;">
      Make a name worksheet
    </a>
    <p style="font-size:13px;color:#57534e;margin:24px 0 0;">
      We never share your email. You can unsubscribe at any time.
    </p>
  </div>
</body>
</html>`;
  return { subject, html };
}
