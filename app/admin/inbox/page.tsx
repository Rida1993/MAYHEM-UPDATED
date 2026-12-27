import { requireAdmin } from "@/lib/auth"
import { getDbPool } from "@/lib/db"

export default async function Inbox() {
  await requireAdmin()
  const {rows} = await getDbPool().query(
    "SELECT id,kind,email,answers,filename,created_at FROM mayhem_private.inquiries ORDER BY created_at DESC")
  return <main className="studio mx-auto max-w-4xl space-y-5 px-6 py-10">
    <h1 className="text-3xl font-black">Quotes & messages</h1>
    {!rows.length && <p className="text-neutral-400">New requests will appear here.</p>}
    {rows.map(row=><section key={row.id} className="break-words">
      <p className="kicker">{row.kind} · {new Date(row.created_at).toLocaleString("en-PK",{timeZone:"Asia/Karachi"})}</p>
      <a href={"mailto:"+encodeURIComponent(row.email)} className="text-lg font-bold">{row.email}</a>
      <dl className="mt-5 space-y-2 text-sm">{Object.entries(row.answers as Record<string,string>).map(([k,v])=>v && <div key={k} className="grid gap-1 sm:grid-cols-[150px_1fr]">
        <dt className="text-neutral-400">{k}</dt><dd className="min-w-0 whitespace-pre-wrap">{v}</dd>
      </div>)}</dl>
      {row.filename && <a className="mt-5 inline-block text-red-400" href={"/api/inquiries/"+row.id}>Download {row.filename}</a>}
      {row.answers["Finishing reference"] && <a className="mt-4 block text-red-400" href={"/api/inquiries/"+row.id+"?file=finish"}>Download finishing reference</a>}
    </section>)}
  </main>
}
