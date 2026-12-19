// Run with node scripts/test-portal.cjs. All database and browser calls stay in memory.
const assert = require("node:assert/strict")
const fs = require("node:fs")
const ts = require("typescript")
const mocks = {}
function load(path) {
  const output = {}
  const {outputText} = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
  })
  Function("exports","require",outputText)(output, key => mocks[key] ?? require(key))
  return output
}
let user, token, session
const submissions = []
const db = {query: async (sql, values) => {
  if (sql.includes("INSERT INTO mayhem_private.accounts")) {
    user = {id:"test",email:values[0],password_hash:values[1],is_admin:values[2]}
    return {rows:[user]}
  }
  if (sql.includes("INSERT INTO mayhem_private.sessions")) session=values[0]
  else if (sql.includes("UPDATE mayhem_private.sessions")) session=null
  else if (sql.includes("JOIN mayhem_private.sessions")) return {rows: session === values[0] ? [user] : []}
  else if (sql.includes("SELECT id,password_hash")) return {rows:[user]}
  else if (sql.includes("INSERT INTO mayhem_private.inquiries")) submissions.push(values)
  else throw Error("Unexpected query")
}}
mocks["./db"] = mocks["../db"] = mocks["@/lib/db"] = {getDbPool:()=>db}
mocks.react = {cache:fn=>fn}
mocks["next/navigation"] = {redirect:path=>{throw Error(path)}}
mocks["next/headers"] = {cookies: async()=>({set:(_,value)=>token=value,get:()=>({value:token}),delete:()=>token=null})}
const auth = mocks["../auth"] = mocks["@/lib/auth"] = load("lib/auth.ts")
const account = load("lib/actions/account.ts")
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
  delete process.env.SMTP_USER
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
  await assert.rejects(account.authenticate(form({...signup,mode:"login"})), /^Error: \/admin$/)
  const fields = {email:signup.email,name:"Test",quantity:"1",Height:"25",units:"cm",finish:"Raw"}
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
  console.log("Portal auth, permissions, contact and quote tests passed")
}
test().catch(e=>{console.error(e);process.exitCode=1})
