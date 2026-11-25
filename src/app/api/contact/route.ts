import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

// The email address that will RECEIVE the contact form submissions
const RECIPIENT_EMAIL = "defutureaudacious@gmail.com";

// The from address — use Resend's test domain during dev,
// swap to your verified domain address in production
const FROM_ADDRESS = "DFA Contact Form <onboarding@resend.dev>";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, subject, message } = body;

    // Basic server-side validation
    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [RECIPIENT_EMAIL],
      replyTo: email,
      subject: `[DFA Contact] ${subject} — from ${fullName}`,
      text: `
Name: ${fullName}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}