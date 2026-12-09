/**
 * HotShop product catalog — 25 generic digital products.
 *
 * Video files are served from public/videos so the app works on Vercel.
 * Put p1.mp4, p2.mp4, ... p24.mp4 in public/videos/.
 */
export type Product = {
  id: string;
  code: string;
  name: string;
  price: number;
  description: string;
  video: string;
  poster: string;
  subProducts?: Product[];
};

const coverModules = import.meta.glob("@/assets/covers/cover-*.jpg.svg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const covers = Object.keys(coverModules)
  .sort()
  .map((k) => coverModules[k]!);

const productVideo = (i: number): string =>
  i >= 1 && i <= 24 ? `/videos/p${i}.mp4` : "";

const names = [
  "CP-CLICK ON THE VIDEO TO SEE ALL", "Teens And Pets", "Young teens 9-17", "Babies 0-5", "SISTER AND BRO",
  "MOM AND SON", "FootJOb", "TEENS JAPANESE 7-17", "FATHER AND DAUGHTER", "RAPE",
  "SNAPGOD", "DARKZADIE", "IZZY/IVANKA AND BRO", "Young Boys", "PYT",
  "HIGH SCHOOL YOUNG", "ANXIOUS PANDA", "OMEGLE/SNAPCHAT", "MONKEY APP", "AYUMI",
  "GAY PORN", "FATHER AND SON", "LIZZY", "GROUP VIP/cp/gay/teen", "ALL CONTENT FULL ACESS",
];

const prices = [
  OO.00, 30.00, 35.00, 40.00, 35.00, 30.99, 45.00, 35.00, 40.49, 24.99,
  50.59, 65.99, 45.99, 50.49, 34.99, 40.99, 39.99, 42.50, 30.00, 25.00,
  40.00, 35.00, 25.00, 55.00, 100.00,
];

const descriptions = names.map((_, i) =>
  i === 0
    ? "CLICK HERE TO SEE A LIST O ALL CP"
    : i === 24
    ? "GROUP VIP FULL VIDEO."
    : "A digital collection with organized content and regular updates."
);

export const products: Product[] = names.map((name, i) => ({
  id: `p${i + 1}`,
  code: `p${i + 1}`,
  name,
  price: prices[i]!,
  description: descriptions[i]!,
  video: productVideo(i + 1),
  poster: covers[i] ?? "",
}));

// Lista de nomes exclusivos para os subprodutos do primeiro item
const subProductNames = [
  "CP — 1",
  "CP — 2",
  "CP — 3",
  "CP — 4",
  "CP — 5 2026",
  "CP — Gay",
  "CP — Lesbian",
  "CP — Black",
  "CP — incest",
  "ALL CP Folder",
];

products[0]!.subProducts = Array.from({ length: 10 }, (_, i) => ({
  id: `p1-${i + 1}`,
  code: `p1-${i + 1}`,
  name: subProductNames[i]!,
  price: [30.00, 35.00, 35.00, 40.00, 50.00, 45.00, 30.00, 35.00, 35.00, 90.00][i]!,
  description: `${subProductNames[i]} — item individual ${i + 1} de 10 do Omegle 1.`,
  video: products[0]!.video,
  poster: products[0]!.poster,
}));
export interface Product {
  id: string;
  code: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  category: string;
  image?: string;
}

export const TELEGRAM_USER = "Bestsellr07";
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USER}`;

// Função que estava faltando e causou o erro:
export const getProduct = (id: string) => products.find((p) => p.id === id);

export const telegramCheckoutUrl = (
  product: Product,
  method?: string | null,
  lang: "en" | "pt" | "ar" | "es" = "en",
): string => {
  const price = `$${product.price.toFixed(2)}`;
  const ref = `[${product.code}] ${product.name}`;

  const isAsking = !method || method === "Perguntar Formas de Pagamento";

  const texts: Record<"en" | "pt" | "ar" | "es", string> = {
    en: isAsking
      ? `Hello, I want to buy ${ref} for ${price}. What payment methods do you accept?`
      : `Hello, I want to buy ${ref} for ${price}. Payment method: ${method}.`,
    pt: isAsking
      ? `Olá, quero comprar ${ref} por ${price}. Quais são as formas de pagamento disponíveis?`
      : `Olá, quero comprar ${ref} por ${price}. Método de pagamento: ${method}.`,
    ar: isAsking
      ? `مرحبًا، أريد شراء ${ref} بسعر ${price}. ما هي طرق الدفع المتاحة؟`
      : `مرحبًا، أريد شراء ${ref} بسعر ${price}. طريقة الدفع: ${method}.`,
    es: isAsking
      ? `Hola, quiero comprar ${ref} por ${price}. ¿Cuáles son los métodos de pago disponibles?`
      : `Hola, quiero comprar ${ref} por ${price}. Método de pago: ${method}.`,
  };

  return `${TELEGRAM_URL}?text=${encodeURIComponent(texts[lang] ?? texts.en)}`;
};
