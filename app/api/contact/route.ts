import { NextRequest, NextResponse } from "next/server";
import { resend, FROM_EMAIL, NOTIFY_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, org, message } = body;

    if (!email || !message) {
      return NextResponse.json({ error: "Email and message are required" }, { status: 400 });
    }

    if (!resend) {
      return NextResponse.json({ error: "Email service not configured" }, { status: 503 });
    }

    await resend.emails.send({
      from: `SapioOS Contact <${FROM_EMAIL}>`,
      to: [NOTIFY_EMAIL],
      replyTo: email,
      subject: `SapioOS contact — ${org || name || email}`,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${name || "—"}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Organisation:</strong> ${org || "—"}</p>
        <hr />
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
