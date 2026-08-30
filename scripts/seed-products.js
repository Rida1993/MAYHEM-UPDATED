const { Pool } = require("pg")

const pool = new Pool({
  connectionString:
    "postgresql://postgres.jjbtfokltvjrgrziemne:Mik%40ilo5212@aws-0-ap-northeast-2.pooler.supabase.com:5432/postgres",
  ssl: { rejectUnauthorized: false },
})

const GALAXY_A27 = {
  title: "Samsung Galaxy A27 5G",
  handle: "galaxy-a27-5g",
  description: "The slim Galaxy A27 5G powers up your productivity with Awesome Intelligence, a 6.7-inch 120Hz Super AMOLED Display, 50MP OIS Triple Camera, and a long-lasting 5000mAh Battery.",
  price: 89999,
  thumbnail: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1000&auto=format&fit=crop&q=80",
  category: "Smartphones",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/wukong.glb",
  video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  colors: JSON.stringify([
    { name: "Light Pink", hex: "#E8B4B8", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1000&auto=format&fit=crop&q=80" },
    { name: "Awesome Navy", hex: "#1E293B", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&auto=format&fit=crop&q=80" },
    { name: "Awesome Iceblue", hex: "#93C5FD", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1000&auto=format&fit=crop&q=80" },
    { name: "Phantom Black", hex: "#18181B", image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=1000&auto=format&fit=crop&q=80" },
  ]),
  highlights: JSON.stringify([
    { tag: "Display", title: '6.7" Super AMOLED with 120Hz Vision Booster', description: "Watch your favorite content in hyper-vivid FHD+ color with up to 1,000 nits peak brightness." },
    { tag: "Camera", title: "50MP Triple Camera System with Nightography & OIS", description: "Capture vivid, high-resolution photos day and night." },
    { tag: "Battery", title: "5,000mAh Battery with 45W Super Fast Charging", description: "Stay powered for up to 2 full days of streaming and gaming." },
    { tag: "Performance", title: "Next-Gen 5G Octa-Core Processor", description: "Multitask effortlessly with powerful 5G connectivity, 8GB RAM, and 256GB internal storage." },
  ]),
  specs: JSON.stringify({
    "Display Size": '6.7" (170.1mm) FHD+ Super AMOLED (1080 x 2340)',
    "Refresh Rate": "120Hz Adaptive",
    "Rear Camera": "50.0 MP (F1.8, OIS) + 8.0 MP Ultra-Wide + 2.0 MP Macro",
    "Front Camera": "13.0 MP (F2.2)",
    "Battery Capacity": "5,000 mAh (Typical)",
    "Charging": "45W Super Fast Charging",
    "Processor": "Octa-Core 5G Processor (2.4GHz, 2GHz)",
    "Memory & Storage": "8GB RAM + 256GB Internal Storage (MicroSD up to 1TB)",
    "Network": "5G Sub6 FDD, 5G Sub6 TDD, 4G LTE, Dual-SIM",
    "Durability": "IP67 Water & Dust Resistance + Gorilla Glass",
    "OS": "One UI with 4 Generations of OS Upgrades & 5 Years Security Updates",
  }),
}

const WUKONG_FIGURE = {
  title: "Black Myth: Wukong – Limited Edition Action Figure",
  handle: "wukong-action-figure",
  description: "Step into the world of Black Myth: Wukong with this premium limited edition hand-painted static statue of the Destined One. Captured in a moment of stoic resolve, this figure embodies the spirit of the warrior who dared to defy the Heavens.",
  price: 29999,
  thumbnail: "/wukong/Wukong-Hero-3.png",
  category: "Collectibles",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/wukong.glb",
  video_url: null,
  colors: JSON.stringify([
    { name: "Front View", hex: "#b8935a", image: "/wukong/Wukong-Gallery-01.png" },
    { name: "Rear View", hex: "#6b7f8a", image: "/wukong/Wukong-Gallery-02.png" },
    { name: "Cinematic", hex: "#2a1f12", image: "/wukong/Wukong-Hero-3.png" },
  ]),
  highlights: JSON.stringify([
    { tag: "Bespoke Artistry", title: "Unlike Anything Mass-Produced", description: "Every unit is individually hand-painted by our master artisans. No two statues are identical.", mediaUrl: "/wukong/Wukong-Gallery-01.png" },
    { tag: "Hyper-Realistic Detail", title: "Crafted Down to Every Brushstroke", description: "From the metallic glint of the Ruyi Jingu Bang to the weathered fabric of his battle-worn robes.", mediaUrl: "/wukong/Wukong-Gallery-02.png" },
    { tag: "The Gaze of the Legend", title: "Every Glance Tells the Story", description: "Meticulously detailed facial features capture Wukong's piercing expression and ancient wisdom.", mediaUrl: "/wukong/Wukong-Hero-3.png" },
    { tag: "Limited Edition", title: "Only a Finite Number Will Ever Exist", description: "Each statue is hand-numbered and comes with a certificate of authenticity." },
  ]),
  specs: JSON.stringify({
    "Scale": "1:6 Ratio (Approx. 30cm tall)",
    "Material": "Premium Cold-Cast Resin",
    "Finish": "Hand-Painted, Multi-Layer",
    "Edition": "Limited Edition - Hand-Numbered",
    "Base Included": "Yes - Decorative Dragon Pedestal",
    "Weight": "Approx. 1.2 kg",
    "Packaging": "Collector's Display Box with Foam Insert",
    "Certificate": "Certificate of Authenticity Included",
    "Delivery": "6-8 Weeks (Handcrafted to Order)",
  }),
}

const MHA_DEKU_BUST = {
  title: "My Hero Academia – Dark Deku Limited Edition Bust",
  handle: "dark-deku-bust",
  description: "Capture the haunting intensity of Izuku Midoriya's 'Dark Hero' arc. This premium static bust portrays a battle-worn Deku, stripped of his innocence and driven by the heavy burden of One For All. Individually hand-painted by master artisans with bespoke battle weathering and Quirk manifestation effects.",
  price: 24999,
  thumbnail: "/mha/MHA-Hero.png",
  category: "Collectibles",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/mha/mha.glb",
  video_url: null,
  colors: JSON.stringify([
    { name: "Front View", hex: "#00f0ff", image: "/mha/MHA-Gallery-01.png" },
    { name: "Rear Armor", hex: "#fde01a", image: "/mha/MHA-Gallery-02.png" },
    { name: "Cinematic Banner", hex: "#111111", image: "/mha/MHA-Hero.png" },
  ]),
  highlights: JSON.stringify([
    { tag: "Vigilante Aesthetic", title: "Hand-Detailed Weathering", description: "Hand-detailed weathering on the tattered cowl and Gran Torino's mud-stained scarf, capturing the grit of the vigilante arc.", mediaUrl: "/mha/MHA-Gallery-01.png" },
    { tag: "Quirk Manifestation", title: "Ethereal Blackwhip Coils", description: "Vibrant highlights capture the ethereal, dark energy of Blackwhip coiling around the torso and gauntlets.", mediaUrl: "/mha/MHA-Gallery-02.png" },
    { tag: "The Piercing Gaze", title: "Facial Exhaustion & Resolve", description: "Meticulous facial detailing reveals Deku's exhaustion and resolve beneath his cracked mask.", mediaUrl: "/mha/MHA-Hero.png" },
    { tag: "Bespoke Battle Damage", title: "Raw Realism", description: "Scorched fabrics and gritty mid-gauntlets provide a raw realism machines cannot replicate." },
  ]),
  specs: JSON.stringify({
    "Scale": "1:6 Scale Bust (Approx. 28cm tall)",
    "Material": "Cold-Cast Polyresin & Acrylic",
    "Finish": "Hand-Painted with Glow Accents",
    "Edition": "Limited Edition Hand-Numbered",
    "Base Included": "Yes — Nameplate Pedestal",
    "Weight": "Approx. 1.4 kg",
    "Packaging": "Collector's Art Box with High-Density Foam",
    "Certificate": "Certificate of Authenticity Included",
  }),
}

const CHAINSAW_MAN = {
  title: "Chainsaw Man – Limited Edition Devil Hunter Statue",
  handle: "chainsaw-man-statue",
  description:
    "Step into the visceral world of Chainsaw Man with this premium static statue. Capturing the kinetic violence of the manga, this piece embodies the relentless hunter who will tear through anything to claim his dreams. Brutally precise sculpt of Denji's head and arm blades over a gore-strewn devil base.",
  price: 27999,
  thumbnail: "/csm/ChainsawMan-Hero.png",
  category: "Collectibles",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/csm/csm.glb",
  video_url: null,
  colors: JSON.stringify([
    { name: "Front Blade", hex: "#ff5500", image: "/csm/Gallery 01.png" },
    { name: "Pile of Carnage Base", hex: "#8b0000", image: "/csm/Gallery 02.png" },
    { name: "Cinematic Banner", hex: "#111111", image: "/csm/ChainsawMan-Hero.png" },
  ]),
  highlights: JSON.stringify([
    { tag: "The Chainsaw Unleashed", title: "Brutally Precise Sculpt", description: "Brutally precise sculpt of Denji's head and arm blades, capturing the mechanical grit of the Chainsaw Devil.", mediaUrl: "/csm/Gallery 01.png" },
    { tag: "Visceral Textures", title: "Tattered Uniform & Blood Splatter", description: "Tattered uniform with hand-applied, multi-toned blood splatter reproducing the series' raw manga energy.", mediaUrl: "/csm/Gallery 02.png" },
    { tag: "The Pile of Carnage", title: "Detailed Defeated Devil Base", description: "Detailed base featuring defeated devils in gore-strewn clarity and multi-layered polyresin texture.", mediaUrl: "/csm/ChainsawMan-Hero.png" },
    { tag: "One-of-a-Kind Tribute", title: "Individually Hand-Painted", description: "Individually hand-painted, every unit is a unique artifact crafted specifically for your personal treasury." },
  ]),
  specs: JSON.stringify({
    "Scale": "1:6 Ratio Statue (Approx. 32cm tall)",
    "Material": "Premium Cold-Cast Resin & Acrylic",
    "Finish": "Hand-Painted Multi-Toned Splatter",
    "Edition": "Limited Edition — Hand-Numbered",
    "Base Included": "Yes — Pile of Carnage Devil Base",
    "Weight": "Approx. 1.6 kg",
    "Packaging": "Collector's Art Display Box with Foam",
    "Certificate": "Certificate of Authenticity Included",
  }),
}

async function upsertProduct(p) {
  await pool.query(
    `INSERT INTO store_products (title, handle, description, price, thumbnail, category, in_stock, model3d_url, video_url, colors, highlights, specs)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     ON CONFLICT (handle) DO UPDATE SET
       title = EXCLUDED.title, description = EXCLUDED.description, price = EXCLUDED.price,
       thumbnail = EXCLUDED.thumbnail, category = EXCLUDED.category, in_stock = EXCLUDED.in_stock,
       model3d_url = EXCLUDED.model3d_url, video_url = EXCLUDED.video_url,
       colors = EXCLUDED.colors, highlights = EXCLUDED.highlights, specs = EXCLUDED.specs;`,
    [p.title, p.handle, p.description, p.price, p.thumbnail, p.category, p.in_stock, p.model3d_url, p.video_url, p.colors, p.highlights, p.specs]
  )
}

async function run() {
  console.log("Ensuring schema columns exist...")
  await pool.query(`
    ALTER TABLE store_products ADD COLUMN IF NOT EXISTS model3d_url TEXT;
    ALTER TABLE store_products ADD COLUMN IF NOT EXISTS video_url TEXT;
    ALTER TABLE store_products ADD COLUMN IF NOT EXISTS colors JSONB;
    ALTER TABLE store_products ADD COLUMN IF NOT EXISTS highlights JSONB;
    ALTER TABLE store_products ADD COLUMN IF NOT EXISTS specs JSONB;
  `)

  console.log("Seeding Samsung Galaxy A27 5G...")
  await upsertProduct(GALAXY_A27)

  console.log("Seeding Wukong Action Figure...")
  await upsertProduct(WUKONG_FIGURE)

  console.log("Seeding My Hero Academia Dark Deku Bust...")
  await upsertProduct(MHA_DEKU_BUST)

  console.log("Seeding Chainsaw Man Devil Hunter Statue...")
  await upsertProduct(CHAINSAW_MAN)

  const res = await pool.query(
    "SELECT title, handle, category, price FROM store_products WHERE handle = ANY($1) ORDER BY created_at",
    [["galaxy-a27-5g", "wukong-action-figure", "dark-deku-bust", "chainsaw-man-statue"]]
  )
  console.log("\n✅ Products in DB:")
  res.rows.forEach(r => console.log(` → [${r.category}] ${r.title} — Rs. ${Number(r.price).toLocaleString()} (${r.handle})`))
  await pool.end()
}

run().catch((err) => {
  console.error("Seed error:", err)
  process.exit(1)
})
