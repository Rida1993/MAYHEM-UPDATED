import { recordInquiry, validEmail } from "@/lib/inquiries"

const limit = 25 * 1024 * 1024
const bad = (error:string) => Response.json({error},{status:400})

export async function POST(req:Request) {
  const pictureLimit = 5 * 1024 * 1024
  if (Number(req.headers.get("content-length")) > limit+pictureLimit+100000) return bad("Use a link for files over 25 MB. Finishing pictures must be under 5 MB.")
  try {
    const data = await req.formData()
    const read = (key:string) => String(data.get(key) || "").trim()
    const email = read("email")
    const source = read("source")
    const units = read("units")
    const finish = read("finish")
    const quantity = Number(read("quantity"))
    if (!validEmail(email) || !read("name")) return bad("Enter a name and valid email.")
    const phone = read("phone")
    if (!/^\+?[0-9 ()-]{7,30}$/.test(phone) || phone.replace(/\D/g,"").length < 7) return bad("Enter a valid phone number.")
    const url = read("url")
    if (url && (url.length > 2000 || !URL.canParse(url) || !/^https?:\/\//i.test(url))) return bad("Enter an HTTP or HTTPS file link.")
    if (!["mm","cm","inches"].includes(units) || !Number.isSafeInteger(quantity) || quantity < 1) return bad("Check the units and quantity.")
    if (!["Raw","Painted"].includes(finish)) return bad("Select a finish.")
    const answers:Record<string,string> = {Name:read("name"),Phone:read("phone"),WhatsApp:read("whatsapp"),Quantity:String(quantity),Finish:finish}
    const dims = ["Height","Width","Depth"].filter(key => read(key))
    if (!dims.length || dims.some(k=>!Number.isFinite(Number(read(k))) || Number(read(k))<=0)) return bad("Enter at least one positive dimension.")
    for (const key of dims) answers[key] = read(key)+" "+units
    if (finish === "Painted") answers["Paint notes"] = read("paint")
    const attachment = data.get("attachment")
    const file = attachment instanceof File && attachment.size ? attachment : undefined
    if (url) answers.Link = url
    if (source === "file") {
      if ((!file && !url) || (file && !/\.(obj|stl|3mf)$/i.test(file.name))) return bad("Upload an OBJ, STL or 3MF file or provide a model link.")
      answers.Project = "Ready to print"
      answers["Print settings"] = read("settings")
    } else if (source === "design") {
      if (!read("brief")) return bad("Describe the design you need.")
      if (file && !/\.(jpe?g|png|pdf)$/i.test(file.name)) return bad("Choose a JPG, PNG or PDF reference.")
      answers.Project = "Custom modeling"
      answers.Brief = read("brief")
    } else if (source === "link") {
      if (file || !url) return bad("Enter an HTTP or HTTPS model link.")
      answers.Project = "Online model"
    } else return bad("Choose a model source.")
    if (file && file.size > limit) return bad("Choose a file up to 25 MB.")
    if (JSON.stringify(answers).length > 12000) return bad("Please shorten your notes.")
    const ref = data.get("finishPicture")
    const picture = ref instanceof File && ref.size ? ref : undefined
    if (picture) {
      if (picture.size > pictureLimit) return bad("Choose a finishing picture up to 5 MB.")
      const signature = Buffer.from(await picture.slice(0,8).arrayBuffer()).toString("hex")
      if (!(/\.png$/i.test(picture.name) && signature === "89504e470d0a1a0a") &&
          !(/\.jpe?g$/i.test(picture.name) && signature.startsWith("ffd8ff"))) return bad("Choose a JPG or PNG finishing picture.")
      answers["Finishing reference"] = picture.name
    }
    await recordInquiry("Quote",email,answers,file,picture)
    return Response.json({success:true})
  } catch {
    return Response.json({error:"Unable to save this request. Please try again."},{status:503})
  }
}
