import { getDbPool } from "./db"

import { notifySubmission } from "./notifications"
export { validEmail } from "./notifications"

export async function recordInquiry(kind:"Quote"|"Contact", email:string, answers:Record<string,string>, file?:File, picture?:File) {
  const data = file ? Buffer.from(await file.arrayBuffer()) : null
  const db = getDbPool()
  const values = [kind,email,JSON.stringify(answers),file?.name ?? null,data]
  if (picture) {
    const bytes = Buffer.from(await picture.arrayBuffer())
    const insert = () => db.query(
      "INSERT INTO mayhem_private.inquiries(kind,email,answers,filename,attachment,finish_picture) VALUES ($1,$2,$3,$4,$5,$6)",
      [...values,bytes])
    try {
      await insert()
    } catch (error) {
      // Upgrade existing installations only when the new column is missing.
      if (!(error instanceof Error && "code" in error && error.code === "42703")) throw error
      await db.query("ALTER TABLE mayhem_private.inquiries ADD COLUMN IF NOT EXISTS finish_picture bytea")
      await insert()
    }
  } else {
    await db.query("INSERT INTO mayhem_private.inquiries(kind,email,answers,filename,attachment) VALUES ($1,$2,$3,$4,$5)",values)
  }
  const summary = new Set(["Project", "Quantity", "Finish", "Height", "Width", "Depth"])
  const entries = Object.entries(answers).filter(([, value]) => value)
  const privateFields = entries.filter(([label]) => !summary.has(label))
  if (file) privateFields.push(["Attachment", file.name])
  await notifySubmission({
    kind, email, privateFields,
    fields: kind === "Contact" ? [["Enquiry", "Contact Us"], ["Status", "Received"]] :
      entries.filter(([label]) => summary.has(label)),
  })
}
