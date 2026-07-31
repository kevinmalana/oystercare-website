import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, FROM_EMAIL, NOTIFY_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name, org, role, provider_size, current_software, biggest_pain } = body;

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    let savedToDb = false;
    if (supabaseUrl && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { error } = await supabaseAdmin.from("waitlist_signups").insert({
        email: cleanEmail,
        name: name?.trim() || null,
        org: org?.trim() || null,
        role: role?.trim() || null,
        provider_size: provider_size?.trim() || null,
        current_software: current_software?.trim() || null,
        biggest_pain: biggest_pain?.trim() || null,
        source: "website",
      });
      if (error) {
        console.error("Supabase insert error:", error);
      } else {
        savedToDb = true;
      }
    }

    if (resend) {
      try {
        await resend.emails.send({
          from: `SapioOS <${FROM_EMAIL}>`,
          to: [cleanEmail],
          subject: "You're on the SapioOS waitlist",
          html: `
            <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto;">
              <h1 style="color: #e11d48; margin-bottom: 8px;">Welcome to SapioOS</h1>
              <p style="color: #334155; font-size: 16px; line-height: 1.6;">
                You're on the waitlist for SapioOS — the CRM NDIS providers actually want to use.
              </p>
              <p style="color: #334155; font-size: 16px; line-height: 1.6;">
                We're building the front-office for Australian NDIS providers: referrals, intake, onboarding, relationships, and risk intelligence — before admin becomes chaos.
              </p>
              <p style="color: #334155; font-size: 16px; line-height: 1.6;">
                We'll be in touch as soon as your spot opens. In the meantime, hit reply if you'd like to share more about what your team needs.
              </p>
              <p style="color: #64748b; font-size: 14px; margin-top: 32px;">
                — The SapioOS team
              </p>
            </div>
          `,
        });
      } catch (e) {
        console.error("Resend user email failed:", e);
      }

      if (name || org || biggest_pain) {
        try {
          await resend.emails.send({
            from: `SapioOS Waitlist <${FROM_EMAIL}>`,
            to: [NOTIFY_EMAIL],
            subject: `New SapioOS waitlist signup — ${org || cleanEmail}`,
            html: `
              <h2>New waitlist signup</h2>
              <p><strong>Email:</strong> ${cleanEmail}</p>
              ${name ? `<p><strong>Name:</strong> ${name}</p>` : ""}
              ${org ? `<p><strong>Organisation:</strong> ${org}</p>` : ""}
              ${role ? `<p><strong>Role:</strong> ${role}</p>` : ""}
              ${provider_size ? `<p><strong>Provider size:</strong> ${provider_size}</p>` : ""}
              ${current_software ? `<p><strong>Current software:</strong> ${current_software}</p>` : ""}
              ${biggest_pain ? `<p><strong>Biggest pain:</strong> ${biggest_pain}</p>` : ""}
              <p><strong>Saved to DB:</strong> ${savedToDb ? "yes" : "no (env not set)"}</p>
            `,
          });
        } catch (e) {
          console.error("Resend notify email failed:", e);
        }
      }
    }

    return NextResponse.json({ ok: true, savedToDb });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
