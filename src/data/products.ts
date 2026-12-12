export type Product = {
  id: string;
  code: string;
  name: string;
  price: number;
  description: string;
  video: string;
  poster: string;
  badge?: string;
  category?: string;
  image?: string;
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

const baseNames = [
  "LICK ON THE VID", "Ts", "ung te", "B", "O",
  "M", "F", "T", "F", "E",
  "S", "DAR", "I", "Ys", "P",
  "H SL Y", "A", "Oj", "M", "A",
  "G", "FAjkfjjfj", "L", "jjfjfly/n", "AESS",
];

const basePrices = [
  45.0, 30.0, 35.0, 40.0, 35.0, 30.99, 45.0, 35.0, 30.0, 35.0,
  40.0, 25.0, 35.0, 40.0, 45.0, 30.0, 35.0, 35.0, 30.0, 25.0,
  40.0, 35.0, 25.0, 55.0, 100.0,
];

const names: string[] = Array.from({ length: 40 }, (_, i) =>
  baseNames[i] ?? `Collection ${i + 1}`,
);

const prices: number[] = Array.from(
  { length: 40 },
  (_, i) => basePrices[i] ?? basePrices[i % basePrices.length]!,
);

const descriptions: string[] = names.map((_, i) =>
  i === 0
    ? "CLICK HERE TO SEE A LIST OF ALL ITEMS"
    : i === 24 || i === 39
      ? "GROUP VIP FULL VIDEO."
      : "A digital collection with organized content and regular updates.",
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

const subProductNames = [
  "Cvggh",
  "ggC",
  "j",
  "C4",
  "fj",
  "kf",
  "sbian",
  "hdjoflack",
  "fkkkst",
  "AhdLL CjkldkPr",
];

products[0]!.subProducts = Array.from({ length: 10 }, (_, i) => ({
  id: `p1-${i + 1}`,
  code: `p1-${i + 1}`,
  name: subProductNames[i]!,
  price: [30.0, 35.0, 35.0, 40.0, 40.0, 35.0, 30.0, 25.0, 35.0, 80.0][i]!,
  description: `${subProductNames[i]} — item individual ${i + 1} de 10 do pack principal.`,
  video: products[0]!.video,
  poster: products[0]!.poster,
}));

export const TELEGRAM_USER = "Bestsellr07";
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USER}`;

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
