import type { ConditionQuestion, PhoneBrand, PhoneModel } from "@/lib/types"

export const phoneBrands: PhoneBrand[] = [
  {
    id: "apple",
    name: "Apple",
    mark: "",
    tone: "bg-black text-white",
    description: "iPhone & iPad",
  },
  {
    id: "samsung",
    name: "Samsung",
    mark: "S",
    tone: "bg-blue-600 text-white",
    description: "Galaxy S, Z & A series",
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    mark: "mi",
    tone: "bg-orange-500 text-white",
    description: "Redmi & Xiaomi flagship",
  },
  {
    id: "oneplus",
    name: "OnePlus",
    mark: "1+",
    tone: "bg-red-600 text-white",
    description: "Never Settle flagships",
  },
  {
    id: "realme",
    name: "realme",
    mark: "R",
    tone: "bg-amber-400 text-black",
    description: "GT & Number series",
  },
  {
    id: "oppo",
    name: "oppo",
    mark: "O",
    tone: "bg-emerald-600 text-white",
    description: "Reno & Find series",
  },
  {
    id: "vivo",
    name: "vivo",
    mark: "V",
    tone: "bg-indigo-600 text-white",
    description: "X & V camera series",
  },
  {
    id: "google",
    name: "Google",
    mark: "G",
    tone: "bg-white text-blue-600 border border-border",
    description: "Pixel smartphones",
  },
  {
    id: "motorola",
    name: "Motorola",
    mark: "M",
    tone: "bg-sky-700 text-white",
    description: "Edge & Razr series",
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
    description: "Magic & Number series",
  },
  {
    id: "asus",
    name: "ASUS",
    mark: "ROG",
    tone: "bg-rose-700 text-white",
    description: "ROG & Zenfone",
  },
]

export const phoneModels: PhoneModel[] = [
  // Apple
  {
    id: "iphone-15",
    brandId: "apple",
    name: "iPhone 15",
    year: 2023,
    startingPrice: 52000,
    imageTone: "from-slate-200 to-slate-50",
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
    imageTone: "from-emerald-100 to-white",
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

  // Xiaomi (Redmi Note 14 highlighted by user)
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

  // Samsung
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
    name: "Galaxy S23",
    year: 2023,
    startingPrice: 29000,
    imageTone: "from-sky-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "galaxy-s23-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 29000 },
      { id: "galaxy-s23-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 32500, popular: true },
    ],
  },

  // OnePlus
  {
    id: "oneplus-12",
    brandId: "oneplus",
    name: "OnePlus 12",
    year: 2024,
    startingPrice: 32000,
    imageTone: "from-rose-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "oneplus-12-256", ram: "12GB", storage: "256GB", label: "12GB / 256GB", basePrice: 32000 },
      { id: "oneplus-12-512", ram: "16GB", storage: "512GB", label: "16GB / 512GB", basePrice: 36000, popular: true },
    ],
  },

  // Google
  {
    id: "pixel-8",
    brandId: "google",
    name: "Google Pixel 8",
    year: 2023,
    startingPrice: 28000,
    imageTone: "from-emerald-100 to-white",
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    variants: [
      { id: "pixel-8-128", ram: "8GB", storage: "128GB", label: "8GB / 128GB", basePrice: 28000 },
      { id: "pixel-8-256", ram: "8GB", storage: "256GB", label: "8GB / 256GB", basePrice: 32000, popular: true },
    ],
  },

  // Nothing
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

export function getModelsForBrand(brandId: string): PhoneModel[] {
  return phoneModels.filter((model) => model.brandId === brandId)
}
