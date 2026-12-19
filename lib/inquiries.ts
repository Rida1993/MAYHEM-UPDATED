import { getDbPool } from "./db"

export function validEmail(email:string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function recordInquiry(kind:"Quote"|"Contact", email:string, answers:Record<string,string>, file?:File) {
  const data = file ? Buffer.from(await file.arrayBuffer()) : null
  await getDbPool().query(
    "INSERT INTO mayhem_private.inquiries(kind,email,answers,filename,attachment) VALUES ($1,$2,$3,$4,$5)",
    [kind,email,JSON.stringify(answers),file?.name ?? null,data])
}
