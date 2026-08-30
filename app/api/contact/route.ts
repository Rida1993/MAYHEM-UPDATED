import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Mayhem Labo Contact Form" <${process.env.SMTP_USER}>`,
      to: "zakstudio24@gmail.com",
      replyTo: email,
      subject: `[MAYHEM LABO] ${subject} — from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0a0a0a;color:#fff;padding:40px;border-radius:16px;border:1px solid #222">
          <h2 style="color:#ef4444;margin-top:0;font-size:24px;letter-spacing:2px;text-transform:uppercase">New Contact Form Message</h2>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
            <tr><td style="padding:8px 0;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px;width:100px">From</td><td style="padding:8px 0;color:#fff;font-weight:600">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px">Email</td><td style="padding:8px 0;color:#ef4444">${email}</td></tr>
            <tr><td style="padding:8px 0;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px">Subject</td><td style="padding:8px 0;color:#fff">${subject}</td></tr>
          </table>
          <div style="background:#111;border:1px solid #222;border-radius:12px;padding:20px">
            <p style="color:#999;font-size:11px;text-transform:uppercase;letter-spacing:2px;margin-top:0">Message</p>
            <p style="color:#e5e5e5;line-height:1.7;white-space:pre-wrap;margin-bottom:0">${message}</p>
          </div>
          <p style="color:#333;font-size:11px;margin-top:24px;text-align:center;text-transform:uppercase;letter-spacing:2px">Mayhem Labo · Where Ideas Take Shape</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
