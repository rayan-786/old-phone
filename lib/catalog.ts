import type { ConditionQuestion, PhoneBrand, PhoneModel, DeviceCategory } from "@/lib/types"

export const phoneBrands: PhoneBrand[] = [
  {
    id: "apple",
    name: "Apple",
    mark: "",
    tone: "bg-black text-white",
    description: "iPhone 15, 14, 13, 12, 11 series",
  },
  {
    id: "samsung",
    name: "Samsung",
    mark: "S",
    tone: "bg-blue-600 text-white",
    description: "Galaxy S, Z Fold/Flip & A series",
  },
  {
    id: "xiaomi",
    name: "Xiaomi / POCO",
    mark: "mi",
    tone: "bg-orange-500 text-white",
    description: "Redmi Note, Xiaomi & POCO X",
  },
  {
    id: "oneplus",
    name: "OnePlus",
    mark: "1+",
    tone: "bg-red-600 text-white",
    description: "OnePlus 12, 11, Nord 3",
  },
  {
    id: "realme",
    name: "realme",
    mark: "R",
    tone: "bg-amber-400 text-black",
    description: "GT Pro & Narzo series",
  },
  {
    id: "oppo",
    name: "oppo",
    mark: "O",
    tone: "bg-teal-600 text-white",
    description: "Reno 11, Find N3 & F series",
  },
  {
    id: "vivo",
    name: "vivo / iQOO",
    mark: "V",
    tone: "bg-indigo-600 text-white",
    description: "V30 Pro, X100 & iQOO 12",
  },
  {
    id: "google",
    name: "Google",
    mark: "G",
    tone: "bg-white text-blue-600 border border-border",
    description: "Pixel 8 Pro, 8 & 7a",
  },
  {
    id: "motorola",
    name: "Motorola",
    mark: "M",
    tone: "bg-sky-700 text-white",
    description: "Edge 50 Pro, Edge 40, Razr",
  },
  {
    id: "nothing",
    name: "NOTHING",
    mark: "N",
    tone: "bg-zinc-900 text-white font-mono",
    description: "Phone (1), (2), (2a)",
  },
  {
    id: "honor",
    name: "honor",
    mark: "H",
    tone: "bg-cyan-600 text-white",
    description: "Honor 200, Magic & X9b",
  },
  {
    id: "asus",
    name: "ASUS",
    mark: "ROG",
    tone: "bg-rose-700 text-white",
    description: "ROG Phone 8 & Zenfone",
  },
  {
    id: "infinix",
    name: "Infinix",
    mark: "INF",
    tone: "bg-emerald-600 text-white",
    description: "Zero 30 & GT 10 Pro",
  },
  {
    id: "tecno",
    name: "Tecno",
    mark: "TEC",
    tone: "bg-blue-800 text-white",
    description: "Camon 30 & Phantom Fold",
  },
]

export const phoneModels: PhoneModel[] = [
  // Apple
  {
    id: "iphone-15-pro-max",
    brandId: "apple",
    name: "iPhone 15 Pro Max",
    year: 2023,
    startingPrice: 85000,
    imageTone: "from-slate-200 to-slate-50",
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iphone-15pm-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 85000, popular: true },
      { id: "iphone-15pm-512", ram: "8GB", storage: "512GB", label: "8GB / 512GB", basePrice: 96000 },
      { id: "iphone-15pm-1tb", ram: "8GB", storage: "1TB", label: "8GB / 1TB", basePrice: 108000 },
    ],
  },
  {
    id: "iphone-15",
    brandId: "apple",
    name: "iPhone 15",
    year: 2023,
    startingPrice: 52000,
    imageTone: "from-blue-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iphone-15-128", ram: "6GB", storage: "128GB", label: "6GB / 128GB", basePrice: 52000 },
      { id: "iphone-15-256", ram: "6GB", storage: "256GB", label: "6GB / 256GB", basePrice: 58000, popular: true },
      { id: "iphone-15-512", ram: "6GB", storage: "512GB", label: "6GB / 512GB", basePrice: 65000 },
    ],
  },
  {
    id: "iphone-14",
    brandId: "apple",
    name: "iPhone 14",
    year: 2022,
    startingPrice: 38000,
    imageTone: "from-blue-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iphone-14-128", ram: "6GB", storage: "128GB", label: "6GB / 128GB", basePrice: 38000 },
      { id: "iphone-14-256", ram: "6GB", storage: "256GB", label: "6GB / 256GB", basePrice: 42500, popular: true },
      { id: "iphone-14-512", ram: "6GB", storage: "512GB", label: "6GB / 512GB", basePrice: 47000 },
    ],
  },
  {
    id: "iphone-13",
    brandId: "apple",
    name: "iPhone 13",
    year: 2021,
    startingPrice: 28000,
    imageTone: "from-blue-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iphone-13-128", ram: "4GB", storage: "128GB", label: "4GB / 128GB", basePrice: 28000 },
      { id: "iphone-13-256", ram: "4GB", storage: "256GB", label: "4GB / 256GB", basePrice: 31000, popular: true },
      { id: "iphone-13-512", ram: "4GB", storage: "512GB", label: "4GB / 512GB", basePrice: 34000 },
    ],
  },
  {
    id: "iphone-12",
    brandId: "apple",
    name: "iPhone 12",
    year: 2020,
    startingPrice: 22000,
    imageTone: "from-purple-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iphone-12-64", ram: "4GB", storage: "64GB", label: "4GB / 64GB", basePrice: 19000 },
      { id: "iphone-12-128", ram: "4GB", storage: "128GB", label: "4GB / 128GB", basePrice: 22000, popular: true },
      { id: "iphone-12-256", ram: "4GB", storage: "256GB", label: "4GB / 256GB", basePrice: 25000 },
    ],
  },
  {
    id: "iphone-11",
    brandId: "apple",
    name: "iPhone 11",
    year: 2019,
    startingPrice: 16000,
    imageTone: "from-amber-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iphone-11-64", ram: "4GB", storage: "64GB", label: "4GB / 64GB", basePrice: 14000 },
      { id: "iphone-11-128", ram: "4GB", storage: "128GB", label: "4GB / 128GB", basePrice: 16000, popular: true },
    ],
  },

  // Xiaomi & Redmi
  {
    id: "redmi-note-14",
    brandId: "xiaomi",
    name: "Redmi Note 14 5G",
    year: 2025,
    startingPrice: 9000,
    imageTone: "from-orange-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "redmi-note-14-128", ram: "6GB", storage: "128GB", label: "6GB / 128GB", basePrice: 9000 },
      { id: "redmi-note-14-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 10500, popular: true },
    ],
  },
  {
    id: "redmi-note-13-pro",
    brandId: "xiaomi",
    name: "Redmi Note 13 Pro 5G",
    year: 2024,
    startingPrice: 14500,
    imageTone: "from-orange-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "redmi-13p-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 14500 },
      { id: "redmi-13p-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 16500, popular: true },
    ],
  },
  {
    id: "xiaomi-14",
    brandId: "xiaomi",
    name: "Xiaomi 14",
    year: 2024,
    startingPrice: 36000,
    imageTone: "from-zinc-200 to-white",
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "xiaomi-14-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 36000 },
      { id: "xiaomi-14-512", ram: "16GB", storage: "512GB", label: "16GB / 512GB", basePrice: 40000, popular: true },
    ],
  },
  {
    id: "poco-x6-pro",
    brandId: "xiaomi",
    name: "POCO X6 Pro 5G",
    year: 2024,
    startingPrice: 16000,
    imageTone: "from-yellow-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "poco-x6p-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 16000 },
      { id: "poco-x6p-512", ram: "12GB", storage: "512GB", label: "12GB / 512GB", basePrice: 18500, popular: true },
    ],
  },

  // Samsung
  {
    id: "galaxy-s24-ultra",
    brandId: "samsung",
    name: "Galaxy S24 Ultra 5G",
    year: 2024,
    startingPrice: 72000,
    imageTone: "from-slate-200 to-white",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "s24u-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 72000, popular: true },
      { id: "s24u-512", ram: "12GB", storage: "512GB", label: "12GB / 512GB", basePrice: 81000 },
    ],
  },
  {
    id: "galaxy-s24",
    brandId: "samsung",
    name: "Galaxy S24 5G",
    year: 2024,
    startingPrice: 38000,
    imageTone: "from-violet-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "galaxy-s24-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 38000 },
      { id: "galaxy-s24-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 42000, popular: true },
    ],
  },
  {
    id: "galaxy-s23",
    brandId: "samsung",
    name: "Galaxy S23 5G",
    year: 2023,
    startingPrice: 29000,
    imageTone: "from-sky-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "galaxy-s23-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 29000 },
      { id: "galaxy-s23-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 32500, popular: true },
    ],
  },
  {
    id: "galaxy-z-fold5",
    brandId: "samsung",
    name: "Galaxy Z Fold 5 5G",
    year: 2023,
    startingPrice: 65000,
    imageTone: "from-indigo-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "zfold5-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 65000, popular: true },
      { id: "zfold5-512", ram: "12GB", storage: "512GB", label: "12GB / 512GB", basePrice: 72000 },
    ],
  },
  {
    id: "galaxy-a54",
    brandId: "samsung",
    name: "Galaxy A54 5G",
    year: 2023,
    startingPrice: 18000,
    imageTone: "from-emerald-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "a54-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 18000 },
      { id: "a54-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 20500, popular: true },
    ],
  },

  // OnePlus
  {
    id: "oneplus-12",
    brandId: "oneplus",
    name: "OnePlus 12 5G",
    year: 2024,
    startingPrice: 32000,
    imageTone: "from-rose-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "oneplus-12-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 32000 },
      { id: "oneplus-12-512", ram: "16GB", storage: "512GB", label: "16GB / 512GB", basePrice: 36000, popular: true },
    ],
  },
  {
    id: "oneplus-12r",
    brandId: "oneplus",
    name: "OnePlus 12R 5G",
    year: 2024,
    startingPrice: 24000,
    imageTone: "from-blue-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "oneplus-12r-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 24000 },
      { id: "oneplus-12r-256", ram: "16GB", storage: "256GB", label: "16GB / 256GB", basePrice: 27500, popular: true },
    ],
  },
  {
    id: "oneplus-nord-3",
    brandId: "oneplus",
    name: "OnePlus Nord 3 5G",
    year: 2023,
    startingPrice: 16500,
    imageTone: "from-teal-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "nord3-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 16500 },
      { id: "nord3-256", ram: "16GB", storage: "256GB", label: "16GB / 256GB", basePrice: 19000, popular: true },
    ],
  },

  // realme
  {
    id: "realme-12-pro-plus",
    brandId: "realme",
    name: "realme 12 Pro+ 5G",
    year: 2024,
    startingPrice: 17500,
    imageTone: "from-amber-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "r12pp-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 17500 },
      { id: "r12pp-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 20000, popular: true },
    ],
  },

  // oppo
  {
    id: "oppo-reno-11-pro",
    brandId: "oppo",
    name: "oppo Reno 11 Pro 5G",
    year: 2024,
    startingPrice: 22000,
    imageTone: "from-teal-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "reno11p-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 22000, popular: true },
    ],
  },

  // vivo
  {
    id: "vivo-v30-pro",
    brandId: "vivo",
    name: "vivo V30 Pro 5G",
    year: 2024,
    startingPrice: 26000,
    imageTone: "from-indigo-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "v30p-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 26000 },
      { id: "v30p-512", ram: "12GB", storage: "512GB", label: "12GB / 512GB", basePrice: 29500, popular: true },
    ],
  },
  {
    id: "iqoo-12",
    brandId: "vivo",
    name: "iQOO 12 5G",
    year: 2023,
    startingPrice: 34000,
    imageTone: "from-red-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "iqoo12-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 34000, popular: true },
      { id: "iqoo12-512", ram: "16GB", storage: "512GB", label: "16GB / 512GB", basePrice: 38000 },
    ],
  },

  // Google
  {
    id: "pixel-8-pro",
    brandId: "google",
    name: "Google Pixel 8 Pro",
    year: 2023,
    startingPrice: 48000,
    imageTone: "from-blue-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "pixel8p-128", ram: "12GB", storage: "128GB", label: "12GB / 128GB", basePrice: 48000, popular: true },
      { id: "pixel8p-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 53000 },
    ],
  },
  {
    id: "pixel-8",
    brandId: "google",
    name: "Google Pixel 8",
    year: 2023,
    startingPrice: 28000,
    imageTone: "from-blue-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "pixel-8-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 28000 },
      { id: "pixel-8-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 32000, popular: true },
    ],
  },

  // Motorola
  {
    id: "moto-edge-50-pro",
    brandId: "motorola",
    name: "Motorola Edge 50 Pro 5G",
    year: 2024,
    startingPrice: 21000,
    imageTone: "from-purple-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "edge50p-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 21000, popular: true },
    ],
  },

  // Nothing
  {
    id: "nothing-phone-2a",
    brandId: "nothing",
    name: "Nothing Phone (2a) 5G",
    year: 2024,
    startingPrice: 15500,
    imageTone: "from-zinc-300 to-white",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "nothing2a-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 15500 },
      { id: "nothing2a-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 18000, popular: true },
    ],
  },
  {
    id: "nothing-phone-2",
    brandId: "nothing",
    name: "Nothing Phone (2)",
    year: 2023,
    startingPrice: 21000,
    imageTone: "from-zinc-300 to-white",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "nothing-2-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 21000 },
      { id: "nothing-2-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 24000, popular: true },
    ],
  },
]

export const conditionQuestions: ConditionQuestion[] = [
  {
    id: "screen",
    stepNumber: 1,
    totalSteps: 6,
    title: "What is the condition of your screen?",
    description: "Check the display in bright light while the screen is powered on.",
    options: [
      {
        key: "no-damage",
        label: "No Damage",
        description: "Looks new and clean. No scratches, lines or dead pixels.",
        multiplier: 1.0,
      },
      {
        key: "minor",
        label: "Minor Scratches",
        description: "Visible on close look, but fully responsive and bright.",
        multiplier: 0.92,
      },
      {
        key: "cracked",
        label: "Cracked",
        description: "Glass cracked but touch works across the screen.",
        multiplier: 0.72,
      },
      {
        key: "not-working",
        label: "Not Working",
        description: "Display issues, lines, touch unresponsive or blank.",
        multiplier: 0.45,
      },
    ],
  },
  {
    id: "body",
    stepNumber: 2,
    totalSteps: 6,
    title: "Is the body of your phone in good condition?",
    description: "Inspect the side frame, back panel, and camera rim.",
    options: [
      {
        key: "no-damage",
        label: "No Damage",
        description: "No scratches, dents or paint peeling.",
        multiplier: 1.0,
      },
      {
        key: "minor",
        label: "Minor Wear & Tear",
        description: "Light scratches or small normal usage marks.",
        multiplier: 0.94,
      },
      {
        key: "cracked",
        label: "Major Damage",
        description: "Visible dents, bends or back glass cracks.",
        multiplier: 0.8,
      },
      {
        key: "not-working",
        label: "Broken",
        description: "Severe frame distortion, missing pieces, or heavy drop marks.",
        multiplier: 0.55,
      },
    ],
  },
]

export const deviceCategories: DeviceCategory[] = [
  {
    id: "smartphones",
    name: "Mobile Phones",
    iconName: "Smartphone",
    description: "Sell old smartphones from Apple, Samsung, Xiaomi, OnePlus, realme, vivo & more",
    popularBrands: phoneBrands,
    conditionQuestions: conditionQuestions,
  },
  {
    id: "laptops",
    name: "Laptops",
    iconName: "Laptop",
    description: "Sell MacBooks, Windows & Gaming laptops instantly",
    popularBrands: [
      { id: "apple-mac", name: "Apple MacBook", mark: "", tone: "bg-black text-white", description: "MacBook Air M1/M2/M3 & Pro" },
      { id: "dell", name: "Dell", mark: "DELL", tone: "bg-blue-700 text-white", description: "XPS, Inspiron, Latitude, Alienware" },
      { id: "hp", name: "HP", mark: "hp", tone: "bg-sky-600 text-white", description: "Spectre, Envy, Pavilion, OMEN" },
      { id: "lenovo", name: "Lenovo", mark: "L", tone: "bg-red-700 text-white", description: "ThinkPad, IdeaPad, Legion, Yoga" },
      { id: "asus-laptop", name: "ASUS", mark: "ROG", tone: "bg-rose-800 text-white", description: "ROG Strix, ZenBook, TUF Gaming" },
      { id: "acer", name: "Acer", mark: "acer", tone: "bg-green-700 text-white", description: "Predator, Nitro, Swift, Aspire" },
    ],
  },
  {
    id: "tablets",
    name: "Tablets & iPads",
    iconName: "Tablet",
    description: "Trade in iPads, Galaxy Tabs & Lenovo tablets",
    popularBrands: [
      { id: "apple-ipad", name: "Apple iPad", mark: "", tone: "bg-slate-900 text-white", description: "iPad Pro, Air, 10th Gen, Mini" },
      { id: "samsung-tab", name: "Samsung Tab", mark: "S", tone: "bg-blue-600 text-white", description: "Galaxy Tab S9, S8 Ultra, A9" },
      { id: "xiaomi-pad", name: "Xiaomi Pad", mark: "mi", tone: "bg-orange-500 text-white", description: "Xiaomi Pad 6, Redmi Pad SE" },
      { id: "oneplus-pad", name: "OnePlus Pad", mark: "1+", tone: "bg-red-600 text-white", description: "OnePlus Pad & Pad Go" },
    ],
  },
  {
    id: "smartwatches",
    name: "Smartwatches",
    iconName: "Watch",
    description: "Sell Apple Watch, Galaxy Watch & Noise wearables",
    popularBrands: [
      { id: "apple-watch", name: "Apple Watch", mark: "", tone: "bg-zinc-900 text-white", description: "Series 9, 8, 7, Ultra 2, SE" },
      { id: "galaxy-watch", name: "Galaxy Watch", mark: "S", tone: "bg-indigo-600 text-white", description: "Galaxy Watch 6 Classic, 5 Pro" },
      { id: "amazfit", name: "Amazfit", mark: "Z", tone: "bg-sky-600 text-white", description: "GTR, GTS, T-Rex Ultra" },
    ],
  },
  {
    id: "smart-tvs",
    name: "Smart TVs & Audio",
    iconName: "Tv",
    description: "Sell 4K Smart TVs, OLED Displays & Soundbars",
    popularBrands: [
      { id: "sony-tv", name: "Sony BRAVIA", mark: "SONY", tone: "bg-black text-white", description: "OLED & Full Array LED TVs" },
      { id: "samsung-tv", name: "Samsung Neo QLED", mark: "S", tone: "bg-blue-600 text-white", description: "QLED, Crystal 4K, The Frame" },
      { id: "lg-tv", name: "LG OLED", mark: "LG", tone: "bg-rose-700 text-white", description: "OLED C3, G3, QNED 4K" },
    ],
  },
]

export function getCategories(): DeviceCategory[] {
  return deviceCategories
}

export function getCategoryById(id: string): DeviceCategory {
  return deviceCategories.find((c) => c.id === id) || deviceCategories[0]
}

export function getModelsForBrand(brandId: string): PhoneModel[] {
  return phoneModels.filter((model) => model.brandId === brandId)
}
