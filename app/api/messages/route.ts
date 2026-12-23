import type { EntityRecord } from "@/lib/types";
import { getErrorMessage } from "@/lib/errors";
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Message from "@/models/Message";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { resend } from "@/lib/resend";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const messages = await Message.find().sort({ createdAt: -1 });
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: getErrorMessage(error) }, { status: 500 });
  }
}

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  let body: EntityRecord;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid message data." }, { status: 400 });
  }

  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim();
  const subject = String(body?.subject || "General Inquiry").trim();
  const budget = String(body?.budget || "").trim();
  const timeline = String(body?.timeline || "").trim();
  const extras = [budget && `Budget: ${budget}`, timeline && `Timeline: ${timeline}`].filter(Boolean).join(" · ");
  const messageText = [String(body?.message || "").trim(), extras].filter(Boolean).join("\n\n");

  if (!name || !email || !messageText || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please add your name, a valid email and your message." },
      { status: 400 }
    );
  }

  const payload = { name, email, subject, message: messageText };

  // Save and email are independent: one failing must not lose the message
  // if the other succeeds. Email stays optional until RESEND_API_KEY is set.
  let savedMessage: EntityRecord | null = null;
  let saveError: unknown = null;
  try {
    await connectToDatabase();
    savedMessage = await Message.create(payload);
  } catch (error) {
    saveError = error;
    console.error("Contact message could not be saved:", error);
  }

  let emailSent = false;
  let emailError: unknown = null;
  if (resend) {
    try {
      const result = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "Portfolio <hello@iamabubakar.site>",
        to: "abubakr.bgnu@gmail.com",
        replyTo: email,
        subject: `New portfolio message: ${subject}`,
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(messageText).replaceAll("\n", "<br />")}</p>
        `,
      });
      if (result.error) throw new Error(result.error.message || "Email failed");
      emailSent = true;
    } catch (error) {
      emailError = error;
      console.error("Contact email notification failed:", error);
    }
  }

  if (savedMessage || emailSent) {
    return NextResponse.json(
      {
        ok: true,
        saved: Boolean(savedMessage),
        emailNotification: emailSent,
        message: savedMessage,
      },
      { status: 201 }
    );
  }

  console.error("Contact message failed on both save and email.", { saveError, emailError });
  return NextResponse.json(
    {
      error:
        "Message could not be saved right now. Please WhatsApp +92 309 7354874 or email abubakr.bgnu@gmail.com.",
    },
    { status: 503 }
  );
}
