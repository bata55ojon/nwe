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

// Edite os nomes aqui (do 1 ao 40)
const names: string[] = [
  "C", // 1 (p1 - recebe as subpastas)
  "GROUP VIP/GAY/CP/TEEN/LESBIAN", // 2 (p2 - fica em cima de p1 no topo)
  "ALL CONTENT *10TB* & GROUP VIP", // 3
  "BABIES 0-5", // 4
  "TEENS AND PETS", // 5
  "YOUNG TEENS 9-17", // 6
  "MOM AND SON", // 7
  "FOOTJOB", // 8
  "DAD AND SON", // 9
  "DAD AND DAUGTHER", // 10
  "HIGH SCHOOL TEEN", // 11
  "AYUMI", // 12
  "SISTER AND BRO", // 13
  "SNAPGOD", // 14
  "YOUNG BOYS", // 15
  "GAY PORN", // 16
  "LESBIAN", // 17
  "TIGER GIRL", // 18
  "RAPE", // 19
  "GERMAN TEENS", // 20
  "BLOWJOB", // 21
  "ANXIOUS PANDA", // 22
  "OMEGLE", // 23
  "LIZZY & INVANKA AND BRO", // 24
  "NEW STUFF PYT", // 25
  "BABY ASHLEY", // 26
  "DARKZADIE", // 27
  "SNAPCHAT", // 28
  "MONKEY APP", // 29
  "JAPANESE TEENS", // 30
  "PYT CHANNEL", // 31
  "BANANA GIRL", // 32
  "AMELIA BLOND", // 33
  "BLACK TEENS", // 34
  "BLACKMAIL", // 35
  "PEDOMOM", // 36
  "DESIRE GARCIA", // 37
  "ENGLISH TEENS", // 38
  "XIMENA GIRLS", // 39
  "EMMI SELLER", // 40
];

// Edite os preços aqui (mesma ordem do 1 ao 40, em USD)
const prices: number[] = [
  45.0, // 1
  30.0, // 2
  35.0, // 3
  40.0, // 4
  35.0, // 5
  30.99, // 6
  45.0, // 7
  35.0, // 8
  30.0, // 9
  35.0, // 10
  40.0, // 11
  25.0, // 12
  35.0, // 13
  40.0, // 14
  45.0, // 15
  30.0, // 16
  35.0, // 17
  35.0, // 18
  30.0, // 19
  25.0, // 20
  40.0, // 21
  35.0, // 22
  25.0, // 23
  55.0, // 24
  100.0, // 25
  30.0, // 26
  35.0, // 27
  40.0, // 28
  45.0, // 29
  50.0, // 30
  30.0, // 31
  35.0, // 32
  40.0, // 33
  45.0, // 34
  55.0, // 35
  30.0, // 36
  35.0, // 37
  40.0, // 38
  50.0, // 39
  90.0, // 40
];

const productVideo = (i: number): string =>
  i >= 1 && i <= names.length ? `/videos/p${i}.mp4` : "";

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
  "CP BLACK",
  "CP 5 HD",
  "CP 4",
  "CP 3",
  "CP 2",
  "CP 1",
  "Lesbian CP",
  "GAY CP",
  "REAL INCEST",
  "ALL CP",
];

// Subpastas no p1 (índice 0)
products[0]!.subProducts = Array.from({ length: 10 }, (_, i) => ({
  id: `p1-${i + 1}`,
  code: `p1-${i + 1}`,
  name: subProductNames[i]!,
  price: [30.0, 35.0, 35.0, 40.0, 40.0, 35.0, 30.0, 25.0, 35.0, 80.0][i]!,
  description: `${subProductNames[i]} — subpasta ${i + 1} de 10 do ${products[0]!.name}.`,
  video: products[0]!.video,
  poster: products[0]!.poster,
}));

export const TELEGRAM_USER = "tentacao_vip";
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
