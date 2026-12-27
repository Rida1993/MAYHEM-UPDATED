import { site } from "./site"

export type Notice = {
  kind: "Contact" | "Quote" | "Order"
  email: string
  fields: [string, string][]
  privateFields: [string, string][]
  reference?: string
}

const designs = {
  Contact: {
    art: "/wukong/Wukong-Gallery-01.png",
    customer: ["Message", "received", "Thanks for reaching out. Our team will reply to the email address you provided."],
    admin: ["New", "contact message", "Reply to this email to get in touch with the sender."],
  },
  Quote: {
    art: "/mha/MHA-Gallery-01.png",
    customer: ["Custom print", "request received", "We’ll review your model, dimensions and finish before preparing a quote."],
    admin: ["New custom", "print request", "Review the project details and any uploaded files in the admin inbox."],
  },
  Order: {
    art: "/csm/Gallery%2001.png",
    customer: ["Order", "received", "Thank you for shopping with Mayhem Labo. Your order is pending confirmation."],
    admin: ["New", "bank transfer order", "Check the delivery details and confirm the order in your dashboard."],
  },
}

const escape = (s: string) => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")

export function renderEmail(notice: Notice, admin: boolean, logo = site + "/email-brand.png") {
  const { kind, fields, privateFields, reference, email } = notice
  const design = designs[kind]
  const [heading, accent, intro] = admin ? design.admin : design.customer
  const rows = [...fields]
  if (admin) rows.push(["Email", email], ...privateFields)
  const [action, path] = admin
    ? kind === "Order" ? ["Manage orders", "/admin"] : ["Open admin inbox", "/admin/inbox"]
    : ["Explore the collection", "/gallery"]
  const subject = "Mayhem Labo | " + heading + " " + accent + (reference ? " · " + reference : "")
  const year = new Date().getFullYear()
  const contact = "zakstudio24@gmail.com"
  const text = [subject, intro, ...rows.map(([k,v]) => k + ": " + v), action + " — " + site + path,
    `Mayhem Labo · Where ideas take shape\n${site} · ${contact}\nCustom prints: ${site}/custom-order\nContact us: ${site}/contact\n© ${year} Mayhem Labo · Karachi, Pakistan`].join("\n\n")
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>@media(max-width:520px){.pad{padding:20px!important}.art{display:none!important}.title{font-size:28px!important}.foot{display:block!important;text-align:left!important;padding-bottom:12px!important}}</style></head>
<body style="margin:0;background:#080808;color:#fff;font-family:Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#080808"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#101012" style="max-width:640px;border:1px solid #333;border-top:4px solid #e3262a;color:white;text-align:left">
<tr><td class="pad" style="padding:26px 32px;background:#000000">
<table role="presentation" cellspacing="0" cellpadding="0"><tr><td bgcolor="#000000"><a href="${site}" style="text-decoration:none"><img src="${logo}" width="228" alt="Mayhem Labo" style="background-color:#000000;display:block;width:228px;max-width:100%;height:auto;border:0"></a><div style="padding-top:5px;font:bold 10px Arial;letter-spacing:1.2px;text-align:center;color:#ddd">WHERE IDEAS TAKE SHAPE</div></td></tr></table></td></tr>
<tr><td class="pad" style="padding:30px 32px;background-color:#160b0d;background-image:linear-gradient(125deg,#0a0a0b 48%,#4b0d11 86%,#b91520 86%,#68090e 89%,#160b0d 89%)">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td>
<h1 class="title" style="font-size:34px;line-height:1.1;margin:0 0 16px;color:white">${heading}<br><span style="color:#ff474a">${accent}</span></h1>
<p style="font-size:15px;line-height:1.6;margin:0;color:#eee">${intro}</p></td>
<td class="art" width="38%"><img src="${site}${design.art}" alt="" width="210" style="display:block;width:100%;height:auto"></td></tr></table></td></tr>
<tr><td class="pad" style="padding:24px 32px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#1d1d20" style="border:1px solid #343437;border-radius:12px;table-layout:fixed">
${rows.map(([key,value]) => `<tr><td width="34%" valign="top" style="padding:12px;color:#ff8383;font:bold 13px Arial;overflow-wrap:anywhere">${escape(key)}</td><td style="padding:12px;color:white;font:14px/1.5 Arial;word-break:break-word;overflow-wrap:anywhere">${escape(value).replace(/\r?\n/g,"<br>")}</td></tr>`).join("")}
</table><p style="margin:26px 0 8px"><a href="${site}${path}" style="display:inline-block;padding:14px 22px;background:#cc1521;border-radius:8px;color:white;text-decoration:none;font-size:14px;font-weight:bold">${action} &rarr;</a></p></td></tr>
<tr><td class="pad" bgcolor="#000000" style="padding:24px 32px;border-top:2px solid #cd1926;color:#bbb;font:13px/1.7 Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>
<td class="foot" valign="middle">
<table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td bgcolor="#000000"><a href="${site}" style="text-decoration:none"><img src="${logo}" width="182" alt="Mayhem Labo" style="background-color:#000000;display:block;width:182px;max-width:100%;height:auto;border:0"></a><div style="padding-top:5px;font:bold 9px Arial;letter-spacing:1.2px;text-align:center;color:#ff6868">WHERE IDEAS TAKE SHAPE</div></td>
</tr></table></td>
<td class="foot" align="right" style="font:13px/1.8 Arial">
<a href="${site}" style="color:white;text-decoration:none">www.mayhemlabo.com</a><br>
<a href="mailto:${contact}" style="color:#ccc;text-decoration:none">${contact}</a></td>
</tr></table>
<div style="margin-top:16px;padding-top:14px;border-top:1px solid #303030">
<a href="${site}/gallery" style="color:white;text-decoration:none">Gallery</a> &nbsp;·&nbsp;
<a href="${site}/custom-order" style="color:white;text-decoration:none">Custom Prints</a> &nbsp;·&nbsp;
<a href="${site}/contact" style="color:white;text-decoration:none">Contact Us</a></div>
<div style="margin-top:6px;font-size:12px;color:#aaa">© ${year} Mayhem Labo &nbsp;·&nbsp; Karachi, Pakistan</div>
</td></tr>
</table></td></tr></table></body></html>`
  return { subject, html, text }
}
