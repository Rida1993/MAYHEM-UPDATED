import path from "node:path"
import { renderEmail, type Notice } from "./email-template"
import nodemailer from "nodemailer"

export function validEmail(email: string) {
  // Accept one mailbox, never a list of recipients or display-name syntax.
  return typeof email === "string" && email.length <= 254 &&
    /^[a-z0-9_+.!#$%&'*=?^`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)
}

export async function notifySubmission(notice: Notice) {
  const { email } = notice
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS
  const admin = process.env.ADMIN_EMAIL?.trim() || "zakstudio24@gmail.com"
  if (!user || !pass || !validEmail(user) || !validEmail(admin)) {
    console.warn("Submission saved. Check SMTP_USER, SMTP_PASS and ADMIN_EMAIL.")
    return
  }

  // Mail failures must never cause a saved order or inquiry to be submitted twice.
  try {
    const mailer = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass: pass.replace(/\s/g, "") },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
    })
    const from = { name: "Mayhem Labo", address: user }
    const cid = "black-logo@mayhemlabo.com"
    const send = async (to: string, replyTo: string, isAdmin: boolean) =>
      mailer.sendMail({
        from, to, replyTo, ...renderEmail(notice, isAdmin, "cid:" + cid),
        attachments: [{ filename: "email-brand.png", path: path.join(process.cwd(), "public/email-brand.png"), cid }],
      })
    const jobs = [send(admin, email, true), send(email, admin, false)]
    const results = await Promise.allSettled(jobs)
    results.forEach((result, index) => {
      if (result.status === "rejected") {
        console.warn("Submission saved. Email failed for", index ? "customer" : "admin", result.reason?.code)
      }
    })
  } catch {
    console.warn("Submission saved. Could not initialize email notifications.")
  }
}
