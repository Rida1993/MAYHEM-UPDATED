// Run with node --env-file=.env --experimental-strip-types scripts/seed-demo.mjs
import { INITIAL_PRODUCTS, getDbPool } from "../lib/db.ts"
import { editorDetails } from "../lib/product-details.ts"
import { access } from "node:fs/promises"

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required")
const samples = [
  ["chainsaw-man-statue", "Chainsaw Man", "Ember", "#ff8954"],
  ["dark-deku-bust", "Dark Deku", "Jade", "#61ffcb"],
  ["wukong-action-figure", "Wukong", "Amber", "#ffcf75"],
]
const db = getDbPool()
const client = await db.connect()
try {
  await client.query("BEGIN")
  for (const [source, name, finish, hex] of samples) {
    const p = INITIAL_PRODUCTS.find(item => item.handle === source)
    const d = editorDetails(p)
    const handle = "demo-" + d.theme + "-" + finish.toLowerCase()
    d.storyImage = d.gallery[1].src
    d.additionalImage = d.gallery[2].src
    for (const photo of d.gallery) await access("public" + photo.src)
    d.edition = finish + " Edition (Demo)"
    d.closing = "Preview the " + finish + " Edition"
    d.shippingNote = ""
    d.outOfStockLabel = "Demo only"
    d.finePrint = "Sample listing for preview only"
    const colors = [{name: finish, hex}, {name: "Silver", hex: "#c4cede"}]
    const {rowCount} = await client.query(
      `INSERT INTO store_products
       (title,handle,description,price,thumbnail,category,in_stock,model3d_url,colors,details)
       VALUES ($1,$2,$3,$4,$5,$6,false,$7,$8,$9)
       ON CONFLICT (handle) DO NOTHING`,
      [name + " - " + d.edition, handle, "Demo listing. " + p.description, p.price,
       d.storyImage, p.category, p.model3d_url, JSON.stringify(colors), JSON.stringify(d)])
    const {rows} = await client.query(
      `SELECT in_stock, model3d_url, details FROM store_products WHERE handle=$1`, [handle])
    const row = rows[0]
    if (rowCount && (row.in_stock || !row.model3d_url || !row.details.features.length ||
        !row.details.additionalFeatures.length || row.details.gallery.length !== 3)) {
      throw new Error("Incomplete sample " + handle)
    }
    console.log(handle, rowCount ? "insert verified" : "already exists")
  }
  await client.query("COMMIT")
  console.log("Committed")
} catch (err) {
  await client.query("ROLLBACK")
  throw err
} finally {
  client.release()
  await db.end()
}
