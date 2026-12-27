"use client"

import { useState } from "react"
import { Box, PencilRuler, Link2, CheckCircle } from "lucide-react"

const choices = [
  { key: "file", title: "I have a print file", Icon: Box },
  { key: "design", title: "I need a custom design", Icon: PencilRuler },
  { key: "link", title: "I found a model online", Icon: Link2 }
]

export default function CustomOrder() {
  const [source, setSource] = useState("file")
  const [largeFile, setLargeFile] = useState(false)
  const [paint, setPaint] = useState(false)
  const [busy,setBusy] = useState(false)
  const [sent,setSent] = useState(false)
  const [error,setError] = useState("")
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setError("")
    const file = form.get("attachment")
    if (file instanceof File && file.size > 25*1024*1024) form.delete("attachment")
    const picture = form.get("finishPicture")
    if (picture instanceof File && picture.size > 5*1024*1024) return setError("Choose a finishing picture up to 5 MB.")
    if (!["Height","Width","Depth"].some(k => Number(form.get(k)) > 0)) return setError("Enter at least one dimension so we can scale the model.")
    setBusy(true)
    try {
      const res = await fetch("/api/quote", {method:"POST", body:form})
      if (!res.ok) setError((await res.json()).error)
      else { setSent(true); window.scrollTo(0,0) }
    } catch { setError("Could not submit your quote request. Please try again.") }
    finally { setBusy(false) }
  }
  if (sent) return <main role="status" className="studio mx-auto max-w-xl px-6 py-24">
    <CheckCircle className="mb-5 text-red-400" size={40}/>
    <h1 className="text-4xl font-bold">Request received</h1>
    <p className="my-6">We’ll get back to you with a quote.</p>
    <a href="/" className="text-red-400">Back to the collection</a>
  </main>
  return <main className="studio mx-auto max-w-4xl px-5 py-14">
    <p className="kicker">CUSTOM PRINTS</p>
    <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Request a quote</h1>
    <p className="mb-10 mt-4 text-neutral-400">Share your model or idea, choose a finish and tell us how to reach you.</p>
    <form className="space-y-6" onSubmit={submit}>
      <section>
        <h2>01 &nbsp; Where are you starting?</h2>
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {choices.map(({key,title,Icon}) => <label key={key} className="cursor-pointer rounded-xl border border-white/15 p-4 has-[:checked]:border-red-500 has-[:checked]:bg-red-500/10">
            <input className="float-right accent-red-500" type="radio" name="source" value={key} checked={source === key} onChange={()=>{setSource(key);setLargeFile(false);setError("")}}/>
            <Icon className="mb-4 text-red-400"/>{title}</label>)}
        </div>
        {source === "link" ? <label>Model link<input name="url" type="url" placeholder="https://" required maxLength={2000}/></label> :
          <div key={source} className="space-y-4">
            {source === "design" && <label>Design brief<textarea name="brief" required rows={4} maxLength={4000} placeholder="Describe the subject, pose and details that matter to you."/></label>}
            <label>{source === "file" ? "3D model · OBJ, STL or 3MF" : "Reference (optional) · JPG, PNG or PDF"} · up to 25 MB
              <input name="attachment" type="file" onChange={e=>setLargeFile((e.target.files?.[0]?.size ?? 0)>25*1024*1024)} accept={source==="file"?".obj,.stl,.3mf":".jpg,.jpeg,.png,.pdf"}/>
            </label>
            {largeFile && <p role="status" className="text-amber-300">This file exceeds 25 MB and won’t be uploaded. Paste a shareable link below or choose a smaller file.</p>}
            <label>File link {largeFile ? "(required)" : "(optional)"} · for files over 25 MB
              <input type="url" name="url" required={largeFile} placeholder="https://" maxLength={2000}/>
            </label>
            {source === "file" && <label>Print settings (optional)<textarea name="settings" placeholder="Material, layer height or infill preferences" maxLength={2000}/></label>}
          </div>}
      </section>
      <section>
        <h2>02 &nbsp; Dimensions & quantity</h2>
        <p className="mb-5 text-sm text-neutral-300">At least one measurement is required. Enter height, width or depth and we’ll scale the rest proportionally.</p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {["Height","Width","Depth"].map(key=><label key={key}>{key}<input type="number" name={key} min="0.001" step="any" placeholder="—"/></label>)}
          <label>Units<select name="units" defaultValue="cm"><option>mm</option><option>cm</option><option>inches</option></select></label>
          <label>Quantity<input type="number" name="quantity" min="1" required defaultValue="1"/></label>
        </div>
      </section>
      <section>
        <h2>03 &nbsp; Finishing</h2>
        <label>Choose a finish<select name="finish" onChange={e=>setPaint(e.target.value==="Painted")}>
          <option value="Raw">Raw print</option><option value="Painted">Fully hand-painted & sealed</option>
        </select></label>
        <p className="my-3 text-sm text-neutral-400">{paint ? "Custom colors, shading and a matte or gloss clear coat." : "Supports removed, washed and cured with minimal cleanup. Lowest cost."}</p>
        {paint && <label>Paint reference notes<textarea name="paint" maxLength={2000} placeholder="Base colors, metallic accents, weathering or a reference to match"/></label>}
        <label className="mt-4">Finishing reference picture (optional) · JPG or PNG up to 5 MB
          <input name="finishPicture" type="file" accept="image/jpeg,image/png"/>
        </label>
      </section>
      <section>
        <h2>04 &nbsp; Contact details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>Name<input required name="name" autoComplete="name" maxLength={100}/></label>
          <label>Email<input required type="email" name="email" autoComplete="email" maxLength={254}/></label>
          <label>WhatsApp (optional)<input type="tel" name="whatsapp" maxLength={30}/></label>
          <label>Phone (required)<input required type="tel" name="phone" autoComplete="tel" maxLength={30}/></label>
        </div>
      </section>
      {error && <p role="alert" className="text-red-400">{error}</p>}
      <button disabled={busy} className="submit w-full">{busy ? "Sending…" : "Request my quote"}</button>
    </form>
  </main>
}
