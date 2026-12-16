import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import { useI18n } from "@/i18n";

const toastCopy: Record<
  string,
  { unknownUser: string; bought: string; verified: string }
> = {
  en: {
    unknownUser: "Unknown user",
    bought: "bought",
    verified: "Verified purchase · just now",
  },
  pt: {
    unknownUser: "Usuário desconhecido",
    bought: "comprou",
    verified: "Compra verificada · agora mesmo",
  },
  es: {
    unknownUser: "Usuario desconocido",
    bought: "compró",
    verified: "Compra verificada · ahora mismo",
  },
  fr: {
    unknownUser: "Utilisateur inconnu",
    bought: "a acheté",
    verified: "Achat vérifié · à l'instant",
  },
  de: {
    unknownUser: "Unbekannter Benutzer",
    bought: "hat gekauft:",
    verified: "Verifizierter Kauf · gerade eben",
  },
  it: {
    unknownUser: "Utente sconosciuto",
    bought: "ha acquistato",
    verified: "Acquisto verificato · proprio ora",
  },
  ru: {
    unknownUser: "Неизвестный пользователь",
    bought: "купил(а)",
    verified: "Подтвержденная покупка · только что",
  },
  ar: {
    unknownUser: "مستخدم غير معروف",
    bought: "اشترى",
    verified: "عملية شراء مؤكدة · الآن",
  },
};

export function PurchaseNotifications() {
  const { lang } = useI18n();
  const [productName, setProductName] = useState<string | null>(null);

  const normalizedLang = (lang || "en").toLowerCase().split("-")[0]!;
  const copy = toastCopy[normalizedLang] ?? toastCopy.en!;

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;

    const show = () => {
      const product = products[Math.floor(Math.random() * products.length)]!;
      setProductName(product.name);
      hideTimer = setTimeout(
        () => setProductName(null),
        10000 + Math.floor(Math.random() * 5000)
      );
    };

    const first = setTimeout(show, 3000);
    const interval = setInterval(show, 5000);
    return () => {
      clearTimeout(first);
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, []);

  if (!productName) return null;

  return (
    <div
      aria-live="polite"
      dir={normalizedLang === "ar" ? "rtl" : "ltr"}
      className="pointer-events-none fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-sm"
    >
      <div className="animate-slide-in-notify glass-panel flex items-start gap-3 rounded-2xl p-3 shadow-glow">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-primary">
          <ShoppingCart className="size-4 text-primary-foreground" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {copy.unknownUser} {copy.bought} {productName}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {copy.verified}
          </p>
        </div>
      </div>
    </div>
  );
}
