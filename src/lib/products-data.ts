import { Product, CategoryInfo, Review } from "./types"

export const categories: CategoryInfo[] = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Cutting-edge gadgets, audio gear, and smart devices.",
    icon: "Cpu",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Trend-forward apparel, footwear, and accessories.",
    icon: "Shirt",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "home",
    name: "Home & Living",
    description: "Furniture, decor, and essentials for every room.",
    icon: "Sofa",
    image:
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "beauty",
    name: "Beauty",
    description: "Skincare, makeup, and wellness must-haves.",
    icon: "Sparkles",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sports",
    name: "Sports & Outdoors",
    description: "Gear and apparel for every active pursuit.",
    icon: "Dumbbell",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "books",
    name: "Books & Media",
    description: "Bestsellers, classics, and curated reads.",
    icon: "BookOpen",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "toys",
    name: "Toys & Games",
    description: "Playtime favorites for kids and collectors.",
    icon: "Gamepad2",
    image:
      "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "grocery",
    name: "Grocery",
    description: "Pantry staples and gourmet treats delivered.",
    icon: "ShoppingBasket",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
  },
]

// Curated product catalog with realistic metadata.
// Images use Unsplash CDN with width/quality params for performance.
export const products: Product[] = [
  {
    id: "p-001",
    name: "AuraSound Wireless Headphones",
    description: "Active noise-cancelling over-ear headphones with 40-hour battery life.",
    longDescription:
      "The AuraSound Wireless Headphones deliver studio-grade audio with hybrid active noise cancellation. Memory-foam earcups and a lightweight headband keep you comfortable through marathon listening sessions, while the 40-hour battery means you'll rarely need to plug in. Multipoint Bluetooth 5.3 lets you switch between laptop and phone seamlessly.",
    price: 199.0,
    compareAtPrice: 279.0,
    currency: "USD",
    category: "electronics",
    subcategory: "Audio",
    brand: "AuraSound",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 1284,
    stock: 42,
    sku: "AS-WH-001",
    tags: ["bestseller", "wireless", "noise-cancelling"],
    features: ["Hybrid ANC", "40h battery", "Bluetooth 5.3", "USB-C fast charge"],
    isFeatured: true,
    isBestSeller: true,
    createdAt: "2024-09-12",
  },
  {
    id: "p-002",
    name: "Nimbus 14 Ultrabook",
    description: "14-inch laptop with 16GB RAM, 1TB SSD, and a stunning OLED display.",
    longDescription:
      "The Nimbus 14 Ultrabook pairs a 2.8K OLED display with a 12-core processor to power through creative workloads. At just 1.2kg and 16mm thin, it slips into any bag. The 72Wh battery lasts up to 18 hours, and the backlit keyboard is tuned for 1.5mm of comfortable travel.",
    price: 1299.0,
    compareAtPrice: 1499.0,
    currency: "USD",
    category: "electronics",
    subcategory: "Laptops",
    brand: "Nimbus",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 412,
    stock: 18,
    sku: "NB-14-Ultra",
    tags: ["new", "premium", "oled"],
    features: ['14" 2.8K OLED', "16GB RAM", "1TB SSD", "18h battery"],
    isNew: true,
    isFeatured: true,
    createdAt: "2025-02-20",
  },
  {
    id: "p-003",
    name: "Pulse Smartwatch Series 6",
    description: "Health-tracking smartwatch with ECG, SpO2, and 7-day battery.",
    longDescription:
      "Track every heartbeat with the Pulse Smartwatch Series 6. Featuring on-demand ECG, blood-oxygen monitoring, sleep analysis, and 100+ workout modes, it's a complete wellness companion on your wrist. The always-on AMOLED display is bright enough for direct sunlight, and the aerospace-grade aluminum case is water-resistant to 50 meters.",
    price: 299.0,
    currency: "USD",
    category: "electronics",
    subcategory: "Wearables",
    brand: "Pulse",
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.5,
    reviewCount: 876,
    stock: 65,
    sku: "PL-SW-6",
    tags: ["bestseller", "fitness"],
    features: ["ECG + SpO2", "7-day battery", "5ATM water resistance", "AMOLED display"],
    isBestSeller: true,
    createdAt: "2024-11-04",
  },
  {
    id: "p-004",
    name: "Lumen 4K Action Camera",
    description: "Waterproof 4K60 action cam with electronic stabilization.",
    longDescription:
      "Capture every adventure in crisp 4K60 with the Lumen Action Camera. HyperSmooth electronic stabilization keeps footage buttery smooth, while the waterproof housing rated to 40m means you can dive without worry. Voice control, dual displays, and live streaming round out a feature set built for creators.",
    price: 249.0,
    compareAtPrice: 329.0,
    currency: "USD",
    category: "electronics",
    subcategory: "Cameras",
    brand: "Lumen",
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.4,
    reviewCount: 318,
    stock: 27,
    sku: "LM-AC-4K",
    tags: ["new", "waterproof"],
    features: ["4K60 video", "40m waterproof", "HyperSmooth stabilization", "Voice control"],
    isNew: true,
    createdAt: "2025-03-15",
  },
  {
    id: "p-005",
    name: "Heritage Wool Overcoat",
    description: "Tailored Italian wool overcoat with timeless silhouette.",
    longDescription:
      "Cut from 80% Italian virgin wool with a satin-lined interior, the Heritage Overcoat is built to last decades. The single-breasted three-button closure and notched lapel offer versatile styling, while the tailored fit flatters without restricting movement. Dry clean only.",
    price: 389.0,
    currency: "USD",
    category: "fashion",
    subcategory: "Outerwear",
    brand: "Atelier Nord",
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 156,
    stock: 12,
    sku: "AN-OC-W01",
    tags: ["premium", "wool"],
    features: ["80% Italian wool", "Satin lining", "Three-button closure", "Tailored fit"],
    isFeatured: true,
    createdAt: "2024-10-22",
  },
  {
    id: "p-006",
    name: "Everyday Leather Sneaker",
    description: "Minimalist full-grain leather sneaker with cushioned insole.",
    longDescription:
      "Hand-finished in Portugal from full-grain leather, the Everyday Sneaker pairs minimalist design with all-day comfort. The memory-foam insole and flexible rubber outsole adapt to your stride, while the cushioned collar prevents blisters. Designed to be worn with or without socks.",
    price: 129.0,
    currency: "USD",
    category: "fashion",
    subcategory: "Footwear",
    brand: "Soleil",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 924,
    stock: 84,
    sku: "SO-SN-01",
    tags: ["bestseller", "leather"],
    features: ["Full-grain leather", "Memory-foam insole", "Rubber outsole", "Hand-finished"],
    isBestSeller: true,
    createdAt: "2024-08-05",
  },
  {
    id: "p-007",
    name: "Linen Weekend Tote",
    description: "Roomy linen-blend tote with leather handles and laptop sleeve.",
    longDescription:
      "The Linen Weekend Tote is the everyday carryall you'll reach for again and again. Heavyweight linen-blend canvas holds its shape, while vegetable-tanned leather handles develop a beautiful patina over time. Interior pockets include a padded 15-inch laptop sleeve and zippered security pocket.",
    price: 89.0,
    compareAtPrice: 119.0,
    currency: "USD",
    category: "fashion",
    subcategory: "Bags",
    brand: "Carry & Co",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.5,
    reviewCount: 268,
    stock: 53,
    sku: "CC-TT-LN",
    tags: ["sale", "linen"],
    features: ["Linen-blend canvas", "Leather handles", "15\" laptop sleeve", "Zip pocket"],
    createdAt: "2024-07-19",
  },
  {
    id: "p-008",
    name: "Merino Crew Sweater",
    description: "Extra-fine merino wool sweater in seven versatile colors.",
    longDescription:
      "Spun from 19.5-micron extra-fine merino wool, this crew sweater is soft enough to wear against the skin. Naturally temperature-regulating and odor-resistant, it transitions from office to weekend effortlessly. Reinforced shoulder seams and ribbed cuffs ensure shape retention wash after wash.",
    price: 109.0,
    currency: "USD",
    category: "fashion",
    subcategory: "Knitwear",
    brand: "Atelier Nord",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 432,
    stock: 38,
    sku: "AN-SW-M01",
    tags: ["wool", "essentials"],
    features: ["19.5-micron merino", "Temperature regulating", "Odor-resistant", "Ribbed cuffs"],
    createdAt: "2024-09-30",
  },
  {
    id: "p-009",
    name: "Scandinavian Lounge Chair",
    description: "Solid oak frame with bouclé upholstery and ergonomic lumbar support.",
    longDescription:
      "Inspired by mid-century Scandinavian design, this lounge chair features a steam-bent solid oak frame and high-resilience foam cushioning wrapped in plush bouclé fabric. The angled backrest provides natural lumbar support, making it equally suited for reading nooks and living rooms. Assembly-free.",
    price: 549.0,
    compareAtPrice: 699.0,
    currency: "USD",
    category: "home",
    subcategory: "Furniture",
    brand: "Nord Home",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.9,
    reviewCount: 89,
    stock: 7,
    sku: "NH-LC-01",
    tags: ["premium", "sale", "oak"],
    features: ["Solid oak frame", "Bouclé upholstery", "Lumbar support", "Assembly-free"],
    isFeatured: true,
    createdAt: "2024-06-12",
  },
  {
    id: "p-010",
    name: "Aroma Diffuser with Mood Light",
    description: "Ultrasonic essential oil diffuser with 7-color ambient lighting.",
    longDescription:
      "Transform any room with the Aroma Diffuser. Ultrasonic technology breaks essential oils into micro-particles for maximum absorption, while the 400ml tank runs up to 10 hours per fill. Seven color modes and an automatic shut-off make it safe for bedrooms and nurseries.",
    price: 49.0,
    currency: "USD",
    category: "home",
    subcategory: "Wellness",
    brand: "Serenity",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.4,
    reviewCount: 1247,
    stock: 96,
    sku: "SR-DF-01",
    tags: ["bestseller", "wellness"],
    features: ["400ml tank", "10h runtime", "7-color light", "Auto shut-off"],
    isBestSeller: true,
    createdAt: "2024-05-08",
  },
  {
    id: "p-011",
    name: "Ceramic Dinner Plate Set (4)",
    description: "Hand-glazed stoneware plates in a warm earthy palette.",
    longDescription:
      "Each piece in this set of four is hand-glazed, meaning no two plates are exactly alike. High-fired stoneware is chip- and scratch-resistant, microwave-safe, and dishwasher-safe. The 10.5-inch diameter is perfect for everyday meals or special occasions.",
    price: 79.0,
    currency: "USD",
    category: "home",
    subcategory: "Tableware",
    brand: "Earth & Ember",
    images: [
      "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 187,
    stock: 41,
    sku: "EE-PL-04",
    tags: ["new", "handmade"],
    features: ["Set of 4", "Hand-glazed", "Microwave safe", "Dishwasher safe"],
    isNew: true,
    createdAt: "2025-01-18",
  },
  {
    id: "p-012",
    name: "Smart LED Floor Lamp",
    description: "App-controlled floor lamp with 16M colors and warm-to-cool whites.",
    longDescription:
      "Set the perfect ambiance with this smart floor lamp. Control brightness, color temperature (2700K-6500K), and 16 million colors from the companion app or your voice assistant. Schedule routines, sync with music, and create scenes for any mood.",
    price: 159.0,
    compareAtPrice: 199.0,
    currency: "USD",
    category: "home",
    subcategory: "Lighting",
    brand: "Nord Home",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.3,
    reviewCount: 234,
    stock: 33,
    sku: "NH-FL-SL",
    tags: ["smart", "sale"],
    features: ["16M colors", "2700K-6500K", "App + voice control", "Music sync"],
    createdAt: "2024-10-30",
  },
  {
    id: "p-013",
    name: "Hydra Glow Vitamin C Serum",
    description: "Brightening serum with 15% vitamin C and hyaluronic acid.",
    longDescription:
      "This lightweight serum combines 15% stabilized vitamin C with hyaluronic acid and vitamin E to brighten dull skin, even tone, and boost hydration. Suitable for all skin types, including sensitive. Vegan and cruelty-free. Apply 3-4 drops to clean skin morning and night.",
    price: 38.0,
    currency: "USD",
    category: "beauty",
    subcategory: "Skincare",
    brand: "Lumière",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.5,
    reviewCount: 3421,
    stock: 142,
    sku: "LM-SR-VC",
    tags: ["bestseller", "vegan"],
    features: ["15% vitamin C", "Hyaluronic acid", "Vegan", "All skin types"],
    isBestSeller: true,
    createdAt: "2024-04-15",
  },
  {
    id: "p-014",
    name: "Velvet Matte Lipstick Set",
    description: "Set of 6 long-wear matte lipsticks in everyday nude tones.",
    longDescription:
      "These velvet matte lipsticks glide on creamy and dry to a comfortable matte finish that lasts up to 8 hours. The set includes six versatile nude shades suitable for every skin tone. Enriched with shea butter and vitamin E to prevent drying.",
    price: 45.0,
    compareAtPrice: 60.0,
    currency: "USD",
    category: "beauty",
    subcategory: "Makeup",
    brand: "Lumière",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 892,
    stock: 78,
    sku: "LM-LP-06",
    tags: ["sale", "set"],
    features: ["Set of 6", "8-hour wear", "Shea butter", "Vitamin E"],
    createdAt: "2024-08-22",
  },
  {
    id: "p-015",
    name: "Bamboo Hair Towel Wrap",
    description: "Antibacterial bamboo-fiber hair wrap that cuts drying time.",
    longDescription:
      "This oversized hair towel wrap is made from naturally antibacterial bamboo fiber. The soft, lightweight material reduces friction and frizz while cutting drying time by up to 50%. A button closure keeps it secure while you go about your routine.",
    price: 22.0,
    currency: "USD",
    category: "beauty",
    subcategory: "Accessories",
    brand: "Serenity",
    images: [
      "https://images.unsplash.com/photo-1631730486587-25c0c2b71d71?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.3,
    reviewCount: 524,
    stock: 110,
    sku: "SR-HW-BM",
    tags: ["new", "bamboo"],
    features: ["Bamboo fiber", "Antibacterial", "Button closure", "50% faster drying"],
    isNew: true,
    createdAt: "2025-02-08",
  },
  {
    id: "p-016",
    name: "Trail Runner Pro Sneakers",
    description: "All-terrain running shoes with grippy outsole and rock plate.",
    longDescription:
      "Conquer any trail in the Trail Runner Pro. A 5mm lugged outsole grips wet and dry surfaces, while an integrated rock plate protects your feet from sharp debris. The breathable mesh upper and gusseted tongue keep debris out. 8mm drop for a natural stride.",
    price: 139.0,
    currency: "USD",
    category: "sports",
    subcategory: "Footwear",
    brand: "Summit",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 612,
    stock: 47,
    sku: "SM-TR-PR",
    tags: ["bestseller", "trail"],
    features: ["5mm lugged outsole", "Rock plate", "Breathable mesh", "8mm drop"],
    isBestSeller: true,
    createdAt: "2024-07-30",
  },
  {
    id: "p-017",
    name: "Adjustable Dumbbell Set (5-52lb)",
    description: "Space-saving adjustable dumbbell that replaces 15 sets.",
    longDescription:
      "Dial in your weight from 5 to 52 pounds in 2.5-pound increments with a quick turn of the handle. This single pair replaces 15 sets of fixed dumbbells, saving you space and money. The included tray and ergonomic grip make switching weights during workouts effortless.",
    price: 349.0,
    compareAtPrice: 429.0,
    currency: "USD",
    category: "sports",
    subcategory: "Equipment",
    brand: "IronCore",
    images: [
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 287,
    stock: 22,
    sku: "IC-DB-52",
    tags: ["sale", "home-gym"],
    features: ["5-52lb adjustable", "2.5lb increments", "Replaces 15 sets", "Ergonomic grip"],
    isFeatured: true,
    createdAt: "2024-09-18",
  },
  {
    id: "p-018",
    name: "Insulated Stainless Steel Bottle",
    description: "24oz vacuum-insulated bottle keeps drinks cold 24h, hot 12h.",
    longDescription:
      "This 24oz bottle uses double-wall vacuum insulation to keep drinks cold for up to 24 hours or hot for 12 hours. The leak-proof lid won't sweat or leak in your bag, and the powder-coated finish provides a secure grip. BPA-free and dishwasher safe on the top rack.",
    price: 32.0,
    currency: "USD",
    category: "sports",
    subcategory: "Accessories",
    brand: "Summit",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 1543,
    stock: 187,
    sku: "SM-BT-24",
    tags: ["bestseller", "insulated"],
    features: ["24oz capacity", "Cold 24h / Hot 12h", "Leak-proof", "BPA-free"],
    isBestSeller: true,
    createdAt: "2024-03-22",
  },
  {
    id: "p-019",
    name: "The Modern Classics Box Set",
    description: "Curated collection of 5 essential novels in a keepsake box.",
    longDescription:
      "Beautifully bound collector's editions of five modern classics: To Kill a Mockingbird, 1984, Brave New World, The Great Gatsby, and Catcher in the Rye. Each features a debossed cover, ribbon marker, and acid-free paper. The keepsake box makes a thoughtful gift.",
    price: 89.0,
    currency: "USD",
    category: "books",
    subcategory: "Fiction",
    brand: "Bindery Press",
    images: [
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.9,
    reviewCount: 432,
    stock: 28,
    sku: "BP-BX-05",
    tags: ["set", "gift"],
    features: ["5 hardcover books", "Debossed covers", "Ribbon markers", "Acid-free paper"],
    isFeatured: true,
    createdAt: "2024-11-25",
  },
  {
    id: "p-020",
    name: "Mindful Journal & Pen Set",
    description: "Hardcover guided journal with refillable fountain pen.",
    longDescription:
      "This guided journal features 365 prompts for reflection, gratitude, and personal growth. The lay-flat binding makes writing comfortable, and the ivory pages are friendly to fountain pens. The included refillable fountain pen has a medium steel nib and comes with a converter and ink cartridges.",
    price: 54.0,
    currency: "USD",
    category: "books",
    subcategory: "Stationery",
    brand: "Bindery Press",
    images: [
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 218,
    stock: 64,
    sku: "BP-JP-01",
    tags: ["new", "guided"],
    features: ["365 prompts", "Lay-flat binding", "Refillable fountain pen", "Medium steel nib"],
    isNew: true,
    createdAt: "2025-01-05",
  },
  {
    id: "p-021",
    name: "Wooden Building Blocks (100 pc)",
    description: "Natural beech-wood blocks in a cotton storage bag.",
    longDescription:
      "Inspire open-ended play with this 100-piece set of natural beech-wood building blocks. Each block is sanded smooth and finished with non-toxic beeswax. The set includes a drawstring cotton bag for easy storage. Recommended for ages 18 months and up.",
    price: 49.0,
    currency: "USD",
    category: "toys",
    subcategory: "Building",
    brand: "Little Maker",
    images: [
      "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 376,
    stock: 89,
    sku: "LM-BB-100",
    tags: ["bestseller", "wooden"],
    features: ["100 pieces", "Natural beech wood", "Non-toxic finish", "Cotton storage bag"],
    isBestSeller: true,
    createdAt: "2024-06-30",
  },
  {
    id: "p-022",
    name: "Strategy Board Game: Cascadia",
    description: "Award-winning tile-laying game for 1-4 players, ages 10+.",
    longDescription:
      "Cascadia is a tile-and-token-laying game where you build a Pacific Northwest ecosystem. Balance habitats and wildlife to score points. Easy to learn in 5 minutes, with strategic depth that rewards repeated play. 30-45 minute playtime for 1-4 players, ages 10+.",
    price: 39.0,
    compareAtPrice: 49.0,
    currency: "USD",
    category: "toys",
    subcategory: "Games",
    brand: "Tabletop Forge",
    images: [
      "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 821,
    stock: 54,
    sku: "TF-BG-CA",
    tags: ["sale", "strategy"],
    features: ["1-4 players", "30-45 min", "Ages 10+", "Award-winning"],
    createdAt: "2024-08-14",
  },
  {
    id: "p-023",
    name: "Single-Origin Coffee Beans (1lb)",
    description: "Ethiopian Yirgacheffe with notes of blueberry and cocoa.",
    longDescription:
      "Sourced from the Yirgacheffe region of Ethiopia, these single-origin beans are roasted to order in small batches. Expect bright acidity with prominent notes of blueberry, cocoa, and jasmine. Medium roast, whole bean. Roasted within 7 days of shipping for maximum freshness.",
    price: 22.0,
    currency: "USD",
    category: "grocery",
    subcategory: "Coffee",
    brand: "Roastery 21",
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 2189,
    stock: 240,
    sku: "R21-CB-YG",
    tags: ["bestseller", "single-origin"],
    features: ["Ethiopian Yirgacheffe", "Medium roast", "Whole bean", "Roasted to order"],
    isBestSeller: true,
    createdAt: "2024-04-02",
  },
  {
    id: "p-024",
    name: "Artisan Olive Oil Trio",
    description: "Three 250ml bottles of cold-pressed single-varietal olive oils.",
    longDescription:
      "Discover the diversity of olive oil with this trio of cold-pressed single-varietal oils from small California producers. The set includes a grassy Arbequina, a peppery Coratina, and a buttery Frantoio. Each comes in a UV-protective bottle to preserve freshness.",
    price: 65.0,
    currency: "USD",
    category: "grocery",
    subcategory: "Pantry",
    brand: "Golden Grove",
    images: [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 145,
    stock: 36,
    sku: "GG-OO-03",
    tags: ["new", "set"],
    features: ["3 x 250ml bottles", "Cold-pressed", "Single-varietal", "UV-protective"],
    isNew: true,
    createdAt: "2025-02-12",
  },
]

export const reviews: Review[] = [
  {
    id: "r-001",
    productId: "p-001",
    author: "Jamie R.",
    rating: 5,
    title: "Best headphones I've owned",
    comment:
      "The noise cancellation is incredible - I can wear these on a flight and forget the engines exist. Battery lasts for a full week of commuting. Worth every penny.",
    date: "2025-04-12",
    verified: true,
  },
  {
    id: "r-002",
    productId: "p-001",
    author: "Sam K.",
    rating: 4,
    title: "Great sound, slightly tight fit",
    comment:
      "Sound quality is excellent across all genres. They feel a bit snug on my larger head after a few hours, but the comfort improves as the earcups break in.",
    date: "2025-03-28",
    verified: true,
  },
  {
    id: "r-003",
    productId: "p-002",
    author: "Priya M.",
    rating: 5,
    title: "Perfect for design work",
    comment:
      "The OLED display is gorgeous - color accuracy out of the box was excellent. Handles Photoshop and Lightroom without breaking a sweat.",
    date: "2025-05-02",
    verified: true,
  },
  {
    id: "r-004",
    productId: "p-006",
    author: "Marcus T.",
    rating: 5,
    title: "My new daily drivers",
    comment:
      "Comfortable from day one and the leather is already developing a nice patina. Goes with everything from jeans to chinos.",
    date: "2025-04-19",
    verified: true,
  },
  {
    id: "r-005",
    productId: "p-013",
    author: "Elena V.",
    rating: 5,
    title: "Visible brightening in 2 weeks",
    comment:
      "My dark spots have noticeably faded and my skin looks more even. Lightweight enough to wear under makeup. Will repurchase.",
    date: "2025-05-15",
    verified: true,
  },
  {
    id: "r-006",
    productId: "p-016",
    author: "Devon L.",
    rating: 4,
    title: "Confident on technical trails",
    comment:
      "Grip is fantastic on wet rocks and roots. Sizing runs a touch small - I'd recommend going up half a size.",
    date: "2025-04-03",
    verified: true,
  },
  {
    id: "r-007",
    productId: "p-019",
    author: "Riley B.",
    rating: 5,
    title: "Stunning set, great gift",
    comment:
      "Gave this as a housewarming gift and the recipient was thrilled. The bindings feel premium and the box is beautiful.",
    date: "2025-03-10",
    verified: true,
  },
  {
    id: "r-008",
    productId: "p-023",
    author: "Aisha N.",
    rating: 5,
    title: "Blueberry notes are unreal",
    comment:
      "I brew this with a V60 and the blueberry notes are front and center. Freshness is noticeably better than grocery store beans.",
    date: "2025-05-20",
    verified: true,
  },
]

// Aggregate helpers
export const brands = Array.from(new Set(products.map((p) => p.brand))).sort()

export const allTags = Array.from(new Set(products.flatMap((p) => p.tags))).sort()

export const priceBounds: [number, number] = [
  Math.floor(Math.min(...products.map((p) => p.price))),
  Math.ceil(Math.max(...products.map((p) => p.price))),
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getReviewsByProduct(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId)
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = products.filter((p) => p.isFeatured)
  return featured.slice(0, limit)
}

export function getBestSellers(limit = 4): Product[] {
  return products.filter((p) => p.isBestSeller).slice(0, limit)
}

export function getNewArrivals(limit = 4): Product[] {
  return products
    .filter((p) => p.isNew)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, limit)
}
