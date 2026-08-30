import { Pool } from "pg"

let pool: Pool | null = null

export function getDbPool(): Pool {
  if (!pool) {
    const connectionString =
      process.env.DATABASE_URL ||
      "postgresql://postgres.jjbtfokltvjrgrziemne:Mik%40ilo5212@aws-0-ap-northeast-2.pooler.supabase.com:5432/postgres"

    pool = new Pool({
      connectionString,
      ssl: {
        rejectUnauthorized: false,
      },
      max: 10,
      idleTimeoutMillis: 30000,
    })
  }
  return pool
}

export type ProductColor = {
  name: string
  hex: string
  image?: string
}

export type ProductHighlight = {
  tag: string
  title: string
  description: string
  mediaUrl?: string
  isVideo?: boolean
}

export type Product = {
  id: string
  title: string
  handle: string
  description: string
  price: number // in PKR
  thumbnail: string
  category?: string
  in_stock?: boolean
  model3d_url?: string
  video_url?: string
  colors?: ProductColor[]
  highlights?: ProductHighlight[]
  specs?: Record<string, string>
}

export type OrderItem = {
  productId: string
  title: string
  price: number
  quantity: number
  thumbnail?: string
  color?: string
}

export type Order = {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_address: string
  customer_city: string
  items: OrderItem[]
  total_amount: number
  payment_method: string
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  created_at: string
}

const GALAXY_A27: Omit<Product, "id"> = {
  title: "Samsung Galaxy A27 5G",
  handle: "galaxy-a27-5g",
  description:
    "The slim Galaxy A27 5G powers up your productivity with Awesome Intelligence, a 6.7-inch 120Hz Super AMOLED Display, 50MP OIS Triple Camera, and a long-lasting 5000mAh Battery.",
  price: 89999,
  thumbnail:
    "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1000&auto=format&fit=crop&q=80",
  category: "Smartphones",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/wukong.glb",
  video_url:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  colors: [
    {
      name: "Light Pink",
      hex: "#E8B4B8",
      image:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1000&auto=format&fit=crop&q=80",
    },
    {
      name: "Awesome Navy",
      hex: "#1E293B",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&auto=format&fit=crop&q=80",
    },
    {
      name: "Awesome Iceblue",
      hex: "#93C5FD",
      image:
        "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1000&auto=format&fit=crop&q=80",
    },
    {
      name: "Phantom Black",
      hex: "#18181B",
      image:
        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=1000&auto=format&fit=crop&q=80",
    },
  ],
  highlights: [
    {
      tag: "Display",
      title: "6.7\" Super AMOLED with 120Hz Vision Booster",
      description:
        "Watch your favorite content in hyper-vivid FHD+ color with up to 1,000 nits peak brightness. Fluid 120Hz refresh rate makes every scroll and gaming session ultra-responsive.",
    },
    {
      tag: "Camera",
      title: "50MP Triple Camera System with Nightography & OIS",
      description:
        "Capture vivid, high-resolution photos day and night. Optical Image Stabilization (OIS) keeps your videos rock steady even on the move.",
    },
    {
      tag: "Battery",
      title: "5,000mAh Battery with 45W Super Fast Charging",
      description:
        "Stay powered for up to 2 full days of streaming and gaming. Power up back to 60% in just 30 minutes.",
    },
    {
      tag: "Performance",
      title: "Next-Gen 5G Octa-Core Processor",
      description:
        "Multitask effortlessly with powerful 5G connectivity, 8GB RAM, and 256GB internal storage expandable up to 1TB.",
    },
  ],
  specs: {
    "Display Size": "6.7\" (170.1mm) FHD+ Super AMOLED (1080 x 2340)",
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
  },
}

const WUKONG_FIGURE: Omit<Product, "id"> = {
  title: "Black Myth: Wukong – Limited Edition Action Figure",
  handle: "wukong-action-figure",
  description:
    "Step into the world of Black Myth: Wukong with this premium limited edition hand-painted static statue of the Destined One. Captured in a moment of stoic resolve, this figure embodies the spirit of the warrior who dared to defy the Heavens. No two statues are identical — each is individually hand-painted by master artisans.",
  price: 29999,
  thumbnail: "/wukong/Wukong-Hero-3.png",
  category: "Collectibles",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/wukong.glb",
  colors: [
    {
      name: "Front View",
      hex: "#b8935a",
      image: "/wukong/Wukong-Gallery-01.png",
    },
    {
      name: "Rear View",
      hex: "#6b7f8a",
      image: "/wukong/Wukong-Gallery-02.png",
    },
    {
      name: "Cinematic",
      hex: "#2a1f12",
      image: "/wukong/Wukong-Hero-3.png",
    },
  ],
  highlights: [
    {
      tag: "Bespoke Artistry",
      title: "Unlike Anything Mass-Produced",
      description:
        "Every unit is individually hand-painted by our master artisans. No two statues are identical, ensuring your piece of the myth is truly one-of-a-kind. Layered techniques simulate realistic wear on the Golden Armor and the subtle sheen of the Great Sage's fur.",
      mediaUrl: "/wukong/Wukong-Gallery-01.png",
    },
    {
      tag: "Hyper-Realistic Detail",
      title: "Crafted Down to Every Brushstroke",
      description:
        "From the metallic glint of the Ruyi Jingu Bang to the weathered fabric of his battle-worn robes, the hand-applied finish provides a level of grit and depth machines cannot replicate.",
      mediaUrl: "/wukong/Wukong-Gallery-02.png",
    },
    {
      tag: "The Gaze of the Legend",
      title: "Every Glance Tells the Story",
      description:
        "Meticulously detailed facial features capture Wukong's piercing expression and ancient wisdom. This is more than a product — it is a unique artifact crafted specifically for your personal treasury.",
      mediaUrl: "/wukong/Wukong-Hero-3.png",
    },
    {
      tag: "Limited Edition",
      title: "Only a Finite Number Will Ever Exist",
      description:
        "Each statue is hand-numbered and comes with a certificate of authenticity. Once they are gone, they are gone forever. Claim your piece of the myth before it is lost to legend.",
    },
  ],
  specs: {
    Scale: "1:6 Ratio (Approx. 30cm tall)",
    Material: "Premium Cold-Cast Resin",
    Finish: "Hand-Painted, Multi-Layer",
    Edition: "Limited Edition — Hand-Numbered",
    "Base Included": "Yes — Decorative Dragon Pedestal",
    Weight: "Approx. 1.2 kg",
    "Packaging": "Collector's Display Box with Foam Insert",
    "Certificate": "Certificate of Authenticity Included",
    "Delivery": "6–8 Weeks (Handcrafted to Order)",
  },
}

const MHA_DEKU_BUST: Omit<Product, "id"> = {
  title: "My Hero Academia – Dark Deku Limited Edition Bust",
  handle: "dark-deku-bust",
  description:
    "Capture the haunting intensity of Izuku Midoriya's 'Dark Hero' arc. This premium static bust portrays a battle-worn Deku, stripped of his innocence and driven by the heavy burden of One For All. Individually hand-painted by master artisans with bespoke battle weathering and Quirk manifestation effects.",
  price: 24999,
  thumbnail: "/mha/MHA-Hero.png",
  category: "Collectibles",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/mha/mha.glb",
  colors: [
    {
      name: "Front View",
      hex: "#00f0ff",
      image: "/mha/MHA-Gallery-01.png",
    },
    {
      name: "Rear Armor",
      hex: "#fde01a",
      image: "/mha/MHA-Gallery-02.png",
    },
    {
      name: "Cinematic Banner",
      hex: "#111111",
      image: "/mha/MHA-Hero.png",
    },
  ],
  highlights: [
    {
      tag: "Vigilante Aesthetic",
      title: "Hand-Detailed Weathering",
      description:
        "Hand-detailed weathering on the tattered cowl and Gran Torino's mud-stained scarf, capturing the grit of the vigilante arc.",
      mediaUrl: "/mha/MHA-Gallery-01.png",
    },
    {
      tag: "Quirk Manifestation",
      title: "Ethereal Blackwhip Coils",
      description:
        "Vibrant highlights capture the ethereal, dark energy of Blackwhip coiling around the torso and gauntlets.",
      mediaUrl: "/mha/MHA-Gallery-02.png",
    },
    {
      tag: "The Piercing Gaze",
      title: "Facial Exhaustion & Resolve",
      description:
        "Meticulous facial detailing reveals Deku's exhaustion and resolve beneath his cracked mask.",
      mediaUrl: "/mha/MHA-Hero.png",
    },
    {
      tag: "Bespoke Battle Damage",
      title: "Raw Realism",
      description:
        "Scorched fabrics and gritty mid-gauntlets provide a raw realism machines cannot replicate.",
    },
  ],
  specs: {
    Scale: "1:6 Scale Bust (Approx. 28cm tall)",
    Material: "Cold-Cast Polyresin & Acrylic",
    Finish: "Hand-Painted with Glow Accents",
    Edition: "Limited Edition Hand-Numbered",
    "Base Included": "Yes — Nameplate Pedestal",
    Weight: "Approx. 1.4 kg",
    Packaging: "Collector's Art Box with High-Density Foam",
    Certificate: "Certificate of Authenticity Included",
  },
}

const CHAINSAW_MAN_FIGURE: Omit<Product, "id"> = {
  title: "Chainsaw Man – Limited Edition Devil Hunter Statue",
  handle: "chainsaw-man-statue",
  description:
    "Step into the visceral world of Chainsaw Man with this premium static statue. Capturing the kinetic violence of the manga, this piece embodies the relentless hunter who will tear through anything to claim his dreams. Brutally precise sculpt of Denji's head and arm blades over a gore-strewn devil base.",
  price: 27999,
  thumbnail: "/csm/ChainsawMan-Hero.png",
  category: "Collectibles",
  in_stock: true,
  model3d_url: "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/csm/csm.glb",
  colors: [
    {
      name: "Front Blade",
      hex: "#ff5500",
      image: "/csm/Gallery 01.png",
    },
    {
      name: "Pile of Carnage Base",
      hex: "#8b0000",
      image: "/csm/Gallery 02.png",
    },
    {
      name: "Cinematic Banner",
      hex: "#111111",
      image: "/csm/ChainsawMan-Hero.png",
    },
  ],
  highlights: [
    {
      tag: "The Chainsaw Unleashed",
      title: "Brutally Precise Sculpt",
      description:
        "Brutally precise sculpt of Denji's head and arm blades, capturing the mechanical grit of the Chainsaw Devil.",
      mediaUrl: "/csm/Gallery 01.png",
    },
    {
      tag: "Visceral Textures",
      title: "Tattered Uniform & Blood Splatter",
      description:
        "Tattered uniform with hand-applied, multi-toned blood splatter reproducing the series' raw manga energy.",
      mediaUrl: "/csm/Gallery 02.png",
    },
    {
      tag: "The Pile of Carnage",
      title: "Detailed Defeated Devil Base",
      description:
        "Detailed base featuring defeated devils in gore-strewn clarity and multi-layered polyresin texture.",
      mediaUrl: "/csm/ChainsawMan-Hero.png",
    },
    {
      tag: "One-of-a-Kind Tribute",
      title: "Individually Hand-Painted",
      description:
        "Individually hand-painted, every unit is a unique artifact crafted specifically for your personal treasury.",
    },
  ],
  specs: {
    Scale: "1:6 Ratio Statue (Approx. 32cm tall)",
    Material: "Premium Cold-Cast Resin & Acrylic",
    Finish: "Hand-Painted Multi-Toned Splatter",
    Edition: "Limited Edition — Hand-Numbered",
    "Base Included": "Yes — Pile of Carnage Devil Base",
    Weight: "Approx. 1.6 kg",
    Packaging: "Collector's Art Display Box with Foam",
    Certificate: "Certificate of Authenticity Included",
  },
}

export const INITIAL_PRODUCTS: Product[] = [
  { id: "prod_chainsaw_man", ...CHAINSAW_MAN_FIGURE },
  { id: "prod_galaxy_a27", ...GALAXY_A27 },
  { id: "prod_wukong_statue", ...WUKONG_FIGURE },
  { id: "prod_dark_deku", ...MHA_DEKU_BUST },
  {
    id: "prod_headphones",
    title: "Aura Noise-Cancelling Headphones",
    handle: "aura-noise-cancelling-headphones",
    description:
      "Engineered with custom 40mm drivers and active hybrid noise cancellation. Experience crystal-clear acoustics, 45-hour battery life, and plush memory-foam ear cushions.",
    price: 18500,
    thumbnail:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    category: "Audio",
    in_stock: true,
  },
  {
    id: "prod_watch",
    title: "Chronos Minimalist Watch",
    handle: "chronos-minimalist-watch",
    description:
      "Crafted from 316L stainless steel with sapphire crystal glass and genuine top-grain leather strap. Water-resistant up to 50m with a precision Japanese quartz movement.",
    price: 14200,
    thumbnail:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    category: "Accessories",
    in_stock: true,
  },
  {
    id: "prod_keyboard",
    title: "Verve Wireless Mechanical Keyboard",
    handle: "verve-wireless-mechanical-keyboard",
    description:
      "Compact 75% layout featuring hot-swappable lubricated linear switches, durable PBT keycaps, per-key RGB backlighting, and dual Bluetooth 5.2 / 2.4GHz wireless connectivity.",
    price: 16900,
    thumbnail:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
    category: "Workspace",
    in_stock: true,
  },
  {
    id: "prod_mug",
    title: "Nomad Matte Ceramic Mug Set",
    handle: "nomad-matte-ceramic-mug-set",
    description:
      "Handcrafted set of two 350ml ceramic mugs featuring a satin tactile glaze and ergonomic handle design. Microwave and dishwasher safe.",
    price: 4500,
    thumbnail:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
    category: "Living",
    in_stock: true,
  },
  {
    id: "prod_backpack",
    title: "Apex Leather Everyday Backpack",
    handle: "apex-leather-everyday-backpack",
    description:
      "Constructed from weather-resistant full-grain leather and water-repellent nylon lining. Includes a padded 16-inch laptop compartment and hidden anti-theft pocket.",
    price: 22000,
    thumbnail:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    category: "Bags",
    in_stock: true,
  },
]

let initialized = false

export async function initDb(): Promise<void> {
  if (initialized) return
  const db = getDbPool()

  try {
    // Create products table with rich media columns
    await db.query(`
      CREATE TABLE IF NOT EXISTS store_products (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        handle TEXT UNIQUE NOT NULL,
        description TEXT NOT NULL,
        price NUMERIC NOT NULL,
        thumbnail TEXT NOT NULL,
        category TEXT,
        in_stock BOOLEAN DEFAULT true,
        model3d_url TEXT,
        video_url TEXT,
        colors JSONB,
        highlights JSONB,
        specs JSONB,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      ALTER TABLE store_products ADD COLUMN IF NOT EXISTS model3d_url TEXT;
      ALTER TABLE store_products ADD COLUMN IF NOT EXISTS video_url TEXT;
      ALTER TABLE store_products ADD COLUMN IF NOT EXISTS colors JSONB;
      ALTER TABLE store_products ADD COLUMN IF NOT EXISTS highlights JSONB;
      ALTER TABLE store_products ADD COLUMN IF NOT EXISTS specs JSONB;
    `)

    // Create orders table
    await db.query(`
      CREATE TABLE IF NOT EXISTS store_orders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_number TEXT UNIQUE NOT NULL,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        customer_address TEXT NOT NULL,
        customer_city TEXT NOT NULL,
        items JSONB NOT NULL,
        total_amount NUMERIC NOT NULL,
        payment_method TEXT DEFAULT 'Cash on Delivery',
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `)

    // Upsert all initial products (including Galaxy A27 5G flagship)
    for (const p of INITIAL_PRODUCTS) {
      await db.query(
        `INSERT INTO store_products (title, handle, description, price, thumbnail, category, in_stock, model3d_url, video_url, colors, highlights, specs)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (handle) DO UPDATE SET
           title = EXCLUDED.title,
           description = EXCLUDED.description,
           price = EXCLUDED.price,
           thumbnail = EXCLUDED.thumbnail,
           category = EXCLUDED.category,
           model3d_url = EXCLUDED.model3d_url,
           video_url = EXCLUDED.video_url,
           colors = EXCLUDED.colors,
           highlights = EXCLUDED.highlights,
           specs = EXCLUDED.specs;`,
        [
          p.title,
          p.handle,
          p.description,
          p.price,
          p.thumbnail,
          p.category,
          p.in_stock,
          p.model3d_url || null,
          p.video_url || null,
          p.colors ? JSON.stringify(p.colors) : null,
          p.highlights ? JSON.stringify(p.highlights) : null,
          p.specs ? JSON.stringify(p.specs) : null,
        ]
      )
    }

    initialized = true
  } catch (err) {
    console.error("Database initialization error:", err)
  }
}
