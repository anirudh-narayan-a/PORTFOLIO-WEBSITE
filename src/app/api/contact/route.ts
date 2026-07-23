import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (message.trim().length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      // Send email using Resend API (via fetch to keep dependencies clean)
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from: "Portfolio Contact Form <onboarding@resend.dev>",
          to: "anirudhnarayan2004@gmail.com",
          subject: `New message from ${name} on Portfolio`,
          html: `
            <h2>New Contact Message</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <blockquote style="background: #f4f4f4; padding: 10px; border-left: 3px solid #ccc; white-space: pre-wrap;">${message}</blockquote>
          `,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Resend API error:", errorData);
        return NextResponse.json({ error: "Failed to send email via Resend." }, { status: 500 });
      }

      return NextResponse.json({ success: true, message: "Email sent successfully." });
    } else {
      // Local dev mode fallback
      console.log("----------------------------------------");
      console.log("DEVELOPMENT MODE: Contact Form Submission");
      console.log(`From: ${name} (${email})`);
      console.log(`Message: ${message}`);
      console.log("----------------------------------------");
      return NextResponse.json({
        success: true,
        message: "Message logged successfully (Dev Mode - no RESEND_API_KEY set).",
      });
    }
  } catch (error: any) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}
