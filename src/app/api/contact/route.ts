import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

// Basic server-side validation
function validate(data: Record<string, string>) {
  if (!data.name?.trim()) return "Chybí jméno / Name is required";
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return "Neplatný e-mail / Invalid email";
  if (!data.message?.trim()) return "Chybí zpráva / Message is required";
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, locale } = body;

    const error = validate({ name, email, message });
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const isCs = locale === "cs";

    // Instantiate lazily so build doesn't fail without the env var
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "CheapApps <noreply@cheapps.cz>",
      to: ["info@cheapps.cz"],
      replyTo: email,
      subject: `[CheapApps] ${subject || (isCs ? "Nová zpráva" : "New message")} — ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111;">
          <div style="background: #4f46e5; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h1 style="margin: 0; color: white; font-size: 20px;">
              ${isCs ? "Nová zpráva z webu" : "New message from website"}
            </h1>
          </div>
          <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #6b7280; font-size: 13px; width: 100px;">
                  ${isCs ? "Jméno" : "Name"}
                </td>
                <td style="padding: 8px 0; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #6b7280; font-size: 13px;">E-mail</td>
                <td style="padding: 8px 0;">
                  <a href="mailto:${email}" style="color: #4f46e5;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #6b7280; font-size: 13px;">
                  ${isCs ? "Předmět" : "Subject"}
                </td>
                <td style="padding: 8px 0;">${subject || "—"}</td>
              </tr>
            </table>

            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />

            <p style="color: #6b7280; font-size: 13px; margin: 0 0 8px;">
              ${isCs ? "Zpráva" : "Message"}
            </p>
            <p style="margin: 0; line-height: 1.7; white-space: pre-wrap;">${message}</p>

            <div style="margin-top: 32px; padding: 16px; background: white; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0; font-size: 12px; color: #9ca3af;">
                ${isCs ? "Odpovědět přímo na" : "Reply directly to"}: <strong>${email}</strong>
              </p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("Contact form error:", message);
    // TODO: remove debug detail before final release
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
