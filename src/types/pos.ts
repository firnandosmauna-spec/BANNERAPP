export interface Product {
  id: string;
  name: string;
  category: string;
  pricePerM2: number;
  unit: "m²" | "pcs" | "lembar";
  icon: string;
  color: string;
  description: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  width: number;
  height: number;
  quantity: number;
  material: string;
  finishing: string;
  designNote: string;
  pricePerM2: number;
  unit: string;
  totalPrice: number;
}

export interface OrderHistory {
  id: string;
  orderNo: string;
  items: string;
  total: number;
  paymentMethod: string;
  status: "selesai" | "proses" | "antrian";
  time: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "banner-vinyl",
    name: "Banner Vinyl",
    category: "Banner",
    pricePerM2: 35000,
    unit: "m²",
    icon: "🖼️",
    color: "#FF6B1A",
    description: "Vinyl premium outdoor",
  },
  {
    id: "spanduk",
    name: "Spanduk",
    category: "Spanduk",
    pricePerM2: 25000,
    unit: "m²",
    icon: "📢",
    color: "#FFB347",
    description: "Spanduk kain/parasut",
  },
  {
    id: "sticker-vinyl",
    name: "Sticker Vinyl",
    category: "Sticker",
    pricePerM2: 45000,
    unit: "m²",
    icon: "🏷️",
    color: "#2ECC71",
    description: "Sticker cutting/print",
  },
  {
    id: "mmt",
    name: "MMT / Flexi",
    category: "MMT",
    pricePerM2: 20000,
    unit: "m²",
    icon: "📋",
    color: "#3498DB",
    description: "Flexi backlite/frontlite",
  },
  {
    id: "neon-box",
    name: "Neon Box",
    category: "Neon Box",
    pricePerM2: 150000,
    unit: "m²",
    icon: "💡",
    color: "#9B59B6",
    description: "Box akrilik + LED",
  },
  {
    id: "baliho",
    name: "Baliho",
    category: "Baliho",
    pricePerM2: 30000,
    unit: "m²",
    icon: "🗺️",
    color: "#E74C3C",
    description: "Cetak baliho besar",
  },
  {
    id: "roll-banner",
    name: "Roll Banner",
    category: "Banner",
    pricePerM2: 55000,
    unit: "m²",
    icon: "🎪",
    color: "#1ABC9C",
    description: "Roll up banner display",
  },
  {
    id: "backdrop",
    name: "Backdrop",
    category: "Backdrop",
    pricePerM2: 40000,
    unit: "m²",
    icon: "🎭",
    color: "#F39C12",
    description: "Backdrop event/foto",
  },
  {
    id: "cutting-sticker",
    name: "Cutting Sticker",
    category: "Sticker",
    pricePerM2: 60000,
    unit: "m²",
    icon: "✂️",
    color: "#E91E63",
    description: "Sticker cutting presisi",
  },
];

export const MATERIALS = [
  "Vinyl Premium",
  "Vinyl Glossy",
  "Vinyl Matte",
  "Parasut",
  "Flexi Korea",
  "Flexi China",
  "Akrilik 3mm",
  "Akrilik 5mm",
];

export const FINISHINGS = [
  "Tanpa Laminasi",
  "Laminasi Doff",
  "Laminasi Glossy",
  "Laminasi Anti-Gores",
];
