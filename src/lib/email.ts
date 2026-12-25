// src/lib/email.ts
import "server-only";

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const EMAIL_FROM =
  process.env.EMAIL_FROM || "Custom Name Tracing <onboarding@resend.dev>";

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ sent: boolean }> {
  if (!RESEND_API_KEY) {
    console.warn(
      "[email] RESEND_API_KEY is not set; skipping send to",
      to,
    );
    return { sent: false };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[email] Resend send failed:", res.status, body);
      return { sent: false };
    }

    return { sent: true };
  } catch (error) {
    console.error("[email] send failed:", error);
    return { sent: false };
  }
}

export function generateWelcomeEmail(): { subject: string; html: string } {
  const subject = "Welcome to Custom Name Tracing";
  const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#fffbeb;">
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1c1917;">
    <h1 style="font-size:22px;margin:0 0 12px;color:#0d9488;">Welcome to Custom Name Tracing</h1>
    <p style="font-size:16px;line-height:1.5;margin:0 0 16px;">
      Thanks for subscribing. We're building a free handwriting starter pack and
      we'll email you as soon as it's ready.
    </p>
    <p style="font-size:16px;line-height:1.5;margin:0 0 16px;">
      In the meantime, try the name tracing generator to print a worksheet for
      any name in seconds.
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