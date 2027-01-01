/**
 * Configurable bakery settings and DEMO menu/pricing.
 *
 * To configure your live WhatsApp number without editing code,
 * set NEXT_PUBLIC_WHATSAPP_NUMBER in `.env.local` (digits with country code, e.g. 919876543210).
 */

export const BAKERY_CONFIG = {
  name: "Little Tin Bakehouse",
  /** Read from environment so the phone number is never hardcoded in source. */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  /** Bakery is open Tuesday–Sunday; 1 = Monday (JS Date.getDay()). */
  closedWeekdays: [1] as readonly number[],
  openHoursText: "Pickup from our doorstep · Tue to Sun, 10 am to 7 pm",
} as const;

export const CATEGORIES = ["All", "Cakes", "Cookies & Rolls", "Bread"] as const;
export type Category = (typeof CATEGORIES)[number];

export type EggPreference = "Eggless" | "With Egg";
export const EGG_PREFERENCES: readonly EggPreference[] = ["Eggless", "With Egg"];

export interface CakeWeightOption {
  label: "500 g" | "1 kg" | "2 kg" | "Discuss on WhatsApp";
  multiplier: number | null;
}

export const STANDARD_CAKE_WEIGHTS: readonly CakeWeightOption[] = [
  { label: "500 g", multiplier: 0.6 },
  { label: "1 kg", multiplier: 1 },
  { label: "2 kg", multiplier: 1.9 },
];

export interface WeeklyBakeItem {
  id: string;
  name: string;
  description: string;
  /** Demo price in INR. */
  price: number;
  category: Exclude<Category, "All">;
  image: string;
  leadTimeDays: number;
  /** When true, customers can also customize flavour, weight, eggless option, message & reference photo. */
  isCustomizableCake?: boolean;
  customBasePricePerKg?: number;
  customFlavours?: readonly string[];
}

export interface CelebrationCakeItem {
  id: string;
  name: string;
  description: string;
  /** Demo base price per 1 kg in INR; null means custom quote on WhatsApp. */
  basePricePerKg: number | null;
  flavours: readonly string[];
  weights: readonly CakeWeightOption[];
  leadTimeDays: number;
  image: string;
}

/**
 * DEMO MENU & PRICING
 * Replace prices, descriptions, or images below with your actual bakery catalog.
 */
export const DEMO_WEEKLY_BAKES: readonly WeeklyBakeItem[] = [
  {
    id: "banana-walnut-loaf",
    name: "Banana walnut loaf",
    description: "Very ripe bananas, toasted walnuts. 500 g",
    price: 350,
    category: "Bread",
    image: "/images/banana-walnut-loaf.jpg",
    leadTimeDays: 1,
  },
  {
    id: "chocolate-fudge-cake",
    name: "Chocolate fudge cake",
    description: "Dark, dense and unapologetic. Half kilo",
    price: 650,
    category: "Cakes",
    image: "/images/chocolate-fudge-cake.jpg",
    leadTimeDays: 1,
    isCustomizableCake: true,
    customBasePricePerKg: 1100,
    customFlavours: ["Chocolate", "Dark chocolate", "Classic fudge"],
  },
  {
    id: "brown-butter-cookies",
    name: "Brown butter cookies",
    description: "Crisp edges, soft middles. Box of 6",
    price: 280,
    category: "Cookies & Rolls",
    image: "/images/brown-butter-cookies.jpg",
    leadTimeDays: 1,
  },
  {
    id: "cinnamon-rolls",
    name: "Cinnamon rolls",
    description: "Sticky, with cream cheese icing. Box of 4",
    price: 360,
    category: "Cookies & Rolls",
    image: "/images/cinnamon-rolls.jpg",
    leadTimeDays: 1,
  },
  {
    id: "garlic-herb-focaccia",
    name: "Garlic herb focaccia",
    description: "Olive oil, rosemary, flaky salt. One tray",
    price: 240,
    category: "Bread",
    image: "/images/garlic-herb-focaccia.jpg",
    leadTimeDays: 1,
  },
];

export const DEMO_CELEBRATION_CAKES: readonly CelebrationCakeItem[] = [
  {
    id: "fresh-fruit-cream-cake",
    name: "Fresh fruit cream cake",
    description: "Light sponge with seasonal fruit, from ₹800 a kilo",
    basePricePerKg: 800,
    flavours: ["Vanilla", "Chocolate"],
    weights: STANDARD_CAKE_WEIGHTS,
    leadTimeDays: 3,
    image: "/images/fresh-fruit-cream-cake.jpg",
  },
  {
    id: "chocolate-truffle-cake",
    name: "Chocolate truffle cake",
    description: "Layers of ganache, from ₹1,100 a kilo",
    basePricePerKg: 1100,
    flavours: ["Dark chocolate", "Milk chocolate"],
    weights: STANDARD_CAKE_WEIGHTS,
    leadTimeDays: 3,
    image: "/images/chocolate-truffle-cake.jpg",
  },
  {
    id: "your-own-idea",
    name: "Your own idea",
    description: "Send us a photo or a theme and we’ll quote a price",
    basePricePerKg: null,
    flavours: ["Vanilla", "Chocolate", "Discuss on WhatsApp"],
    weights: [
      ...STANDARD_CAKE_WEIGHTS,
      { label: "Discuss on WhatsApp", multiplier: null },
    ],
    leadTimeDays: 3,
    image: "/images/custom-celebration-cake.jpg",
  },
];

/** Calculates unit price for a customized cake based on base price per kg and selected weight. */
export function calculateCakeUnitPrice(
  basePricePerKg: number | null,
  weights: readonly CakeWeightOption[],
  selectedWeight: string,
): number | null {
  if (basePricePerKg === null) return null;
  const match = weights.find((w) => w.label === selectedWeight);
  if (!match || match.multiplier === null) return null;
  return Math.round(basePricePerKg * match.multiplier);
}
