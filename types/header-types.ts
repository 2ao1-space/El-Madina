export type Panel = "user" | "cart" | "search" | "menu" | null;

export const DEMO_PRODUCTS = [
  {
    id: 1,
    name: "بوكس شوكولاتة فاخر",
    category: "شوكولاتة",
    price: 350,
    image: "/images/product_1.jpg",
  },
  {
    id: 2,
    name: "تمر عجوة المدينة",
    category: "تمور",
    price: 220,
    image: "/images/product_2.jpg",
  },
  {
    id: 3,
    name: "قهوة عربية فاخرة",
    category: "مشروبات",
    price: 180,
    image: "/images/product_3.jpg",
  },
  {
    id: 4,
    name: "عسل طبيعي",
    category: "منتجات طبيعية",
    price: 290,
    image: "/images/product_4.jpg",
  },
];
export type CartItem = (typeof DEMO_PRODUCTS)[number] & { quantity: number };
