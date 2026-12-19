import { recordInquiry, validEmail } from "@/lib/inquiries"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const {name,email,subject,message} = await req.json()
    if (![name,email,subject,message].every(v => typeof v === "string" && v.trim()) ||
        !validEmail(email) || name.length > 150 || subject.length > 200 || message.length > 10000) {
      return Response.json({error:"Check your contact details and message."},{status:400})
    }
    await recordInquiry("Contact",email,{Name:name,Subject:subject,Message:message})
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS
    if (user && pass) {
      const mailer = nodemailer.createTransport({service:"gmail",auth:{user,pass}})
      await mailer.sendMail({
        from:user, to:"zakstudio24@gmail.com", replyTo:email,
        subject:"[MAYHEM LABO] "+subject, text:name+" <"+email+">\n\n"+message
      }).catch(()=>console.warn("Message saved but email notification failed"))
    }
    return Response.json({success:true})
  } catch {
    return Response.json({error:"Unable to save message."},{status:503})
  }
}
