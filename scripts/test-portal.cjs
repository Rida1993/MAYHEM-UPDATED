// Run with node scripts/test-portal.cjs. All database and browser calls stay in memory.
const assert = require("node:assert/strict")
const fs = require("node:fs")
const ts = require("typescript")
const mocks = {}
function load(path) {
  const output = {}
  const {outputText} = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}
  })
  Function("exports","require",outputText)(output, key => mocks[key] ?? require(key))
  return output
}
let user, session, pending
const jar = new Map()
const submissions = []
const db = {query: async (sql, values) => {
  if (sql.includes("INSERT INTO mayhem_private.accounts")) {
    user = {id:"test",email:values[0],password_hash:values[1],is_admin:values[2]}
    return {rows:[user]}
  }
  if (sql.includes("INSERT INTO mayhem_private.sessions")) {
    if (values[0].startsWith("pending:")) pending=values[0]
    else session=values[0]
  }
  else if (sql.includes("DELETE FROM mayhem_private.sessions")) {
    const valid=pending===values[0] && user.is_admin
    pending=null
    return {rows:valid?[{account_id:user.id}]:[]}
  }
  else if (sql.includes("INSERT INTO store_orders")) {
    assert.equal(values[6], 2900)
    return {rows:[{order_number:values[0]}]}
  }
  else if (sql.includes("UPDATE mayhem_private.sessions")) session=null
  else if (sql.includes("JOIN mayhem_private.sessions")) return {rows: session === values[0] ? [user] : []}
  else if (sql.includes("SELECT id,password_hash")) return {rows:[user]}
  else if (sql.includes("INSERT INTO mayhem_private.inquiries")) submissions.push(values)
  else throw Error("Unexpected query")
}}
mocks["./db"] = mocks["../db"] = mocks["@/lib/db"] = {getDbPool:()=>db}
mocks.react = {cache:fn=>fn}
mocks["next/navigation"] = {redirect:path=>{throw Error(path)}}
mocks["next/headers"] = {cookies: async()=>({set:(k,v)=>jar.set(k,v),get:k=>({value:jar.get(k)}),delete:k=>jar.delete(k)})}
const auth = mocks["../auth"] = mocks["@/lib/auth"] = load("lib/auth.ts")
const account = load("lib/actions/account.ts")
const mail = []
mocks.nodemailer = {createTransport:()=>({sendMail:async msg=>mail.push(msg)})}
mocks["./site"] = load("lib/site.ts")
mocks["./email-template"] = load("lib/email-template.ts")
mocks["./notifications"] = mocks["../notifications"] = load("lib/notifications.ts")
mocks["@/lib/db"].initDb = async()=>{}
mocks["@/lib/payment"] = load("lib/payment.ts")
const orders = load("lib/actions/orders.ts")
mocks["@/lib/inquiries"] = load("lib/inquiries.ts")
const quote = load("app/api/quote/route.ts")
const contact = load("app/api/contact/route.ts")
const download = load("app/api/inquiries/[id]/route.ts")
function form(fields) {
  const data = new FormData()
  for (const [k,v] of Object.entries(fields)) data.set(k,v)
  return data
}
async function test() {
  Object.assign(process.env,{SMTP_USER:"test@example.com",SMTP_PASS:"mock",ADMIN_EMAIL:"admin@example.com"})
  process.env.ADMIN_SIGNUP_CODE = "test-invite"
  const signup = {mode:"signup",email:"sample@example.com",password:"a test password"}
  await assert.rejects(auth.requireAdmin(), /login/)
  await assert.rejects(account.authenticate(form({...signup,invite:"invalid"})), /error=invite/)
  await assert.rejects(account.authenticate(form(signup)), /^Error: \/account$/)
  assert.notEqual(user.password_hash,signup.password)
  await assert.rejects(auth.requireAdmin(), /denied/)
  assert.equal((await download.GET(null,{})).status,403)
  await assert.rejects(account.authenticate(form({...signup,invite:"test-invite"})), /^Error: \/admin$/)
  await auth.requireAdmin()
  await assert.rejects(account.signOut(), /^Error: \/$/)
  await assert.rejects(auth.requireAdmin(), /login/)
  await assert.rejects(account.authenticate(form({...signup,mode:"login",password:"incorrect password"})), /credentials/)
  const login = () => account.authenticate(form({...signup,mode:"login"}))
  await assert.rejects(login(), /login\/verify/)
  await assert.rejects(auth.requireAdmin(), /login/)
  await assert.rejects(account.verifyAdmin(form({code:"wrong"})), /error=verification/)
  await assert.rejects(auth.requireAdmin(), /login/)
  await assert.rejects(login(), /login\/verify/)
  const pendingToken = jar.get("mayhem_admin_pending")
  await assert.rejects(account.verifyAdmin(form({code:"test-invite"})), /^Error: \/admin$/)
  await auth.requireAdmin()
  jar.set("mayhem_admin_pending",pendingToken)
  await assert.rejects(account.verifyAdmin(form({code:"test-invite"})), /error=verification/)
  const fields = {email:signup.email,name:"Test",phone:"03001234567",quantity:"1",Height:"25",units:"cm",finish:"Raw"}
  async function send(extra) {
    return (await quote.POST(new Request("http://localhost/api/quote",{method:"POST",body:form({...fields,...extra})}))).status
  }
  assert.equal(await send({source:"file"}),400)
  assert.equal(await send({source:"file",attachment:new File(["solid test"],"test.stl")}),200)
  assert.equal(await send({source:"design",brief:"A model",attachment:new File(["test"],"ref.png"),finish:"Painted",paint:"blue"}),200)
  assert.equal(await send({source:"link",url:"https://example.com/model"}),200)
  assert.equal(await send({source:"link",url:"https://example.com",Height:""}),400)
  assert.equal((await contact.POST({json:async()=>({...fields,subject:"test",message:"hello"})})).status,200)
  assert.equal(submissions.length,4)
  assert.equal(submissions[0][4].toString(),"solid test")
  assert.equal(JSON.parse(submissions[1][2])["Paint notes"],"blue")
  const link = {source:"file",url:"https://example.com/model.stl",Height:"",Width:"15"}
  assert.equal(await send({...link,phone:""}),400)
  assert.equal(await send({...link,url:"invalid"}),400)
  assert.equal(await send({...link,finishPicture:new File(["bad"],"bad.jpg")}),400)
  assert.equal(await send(link),200)
  assert.equal(JSON.parse(submissions[4][2]).Link,link.url)
  const png=Buffer.from("89504e470d0a1a0a","hex")
  assert.equal(await send({source:"file",Height:"",Depth:"5",attachment:new File(["model"],"part.stl"),finishPicture:new File([png],"finish.png")}),200)
  assert.equal(submissions[5][4].toString(),"model")
  assert.deepEqual(submissions[5][5],png)
  const order = {customer_name:"Test",customer_phone:fields.phone,customer_address:"Street",customer_city:"Karachi",
    items:[{quantity:2,title:"<test>",price:700}],total_amount:1400}
  assert.equal((await orders.createOrder(order)).success,false)
  assert.equal((await orders.createOrder({...order,customer_email:signup.email})).success,true)
  assert.equal(mail.length,14)
  for (const message of mail.slice(-2)) {
    assert.match(message.html, /50% when you place your order and the remaining 50% at dispatch/)
    assert.match(message.text, /bank account details/)
    assert.ok(message.text.includes("Rs. 1,500"))
    assert.ok(message.text.includes("Rs. 2,900"))
  }
  for (let i=0;i<mail.length;i+=2) {
    assert.equal(mail[i].to,"admin@example.com")
    assert.equal(mail[i+1].to,signup.email)
    assert.ok(mail[i].html.includes("/admin"))
    assert.ok(!mail[i+1].html.includes("/admin"))
    assert.ok(mail[i+1].text)
    for (const message of [mail[i], mail[i+1]]) {
      assert.equal(message.html.split("cid:" + message.attachments[0].cid).length, 3)
      assert.ok(fs.existsSync(message.attachments[0].path))
    }
  }
  assert.match(mail.at(-1).html,/&lt;test&gt;/)
  assert.match(mail.at(-1).html,/20–25 days/)
  assert.match(mail.at(-1).html,/1,400/)
  console.log("Portal auth, permissions, contact and quote tests passed")
}
test().catch(e=>{console.error(e);process.exitCode=1})
