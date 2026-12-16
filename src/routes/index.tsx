import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Lock, Zap, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { CountdownTimer } from "@/components/site/CountdownTimer";
import { useBuy } from "@/components/site/BuyContext";
import { FeaturesSection, CtaSection } from "@/components/site/sections";
import { useI18n } from "@/i18n";
import { products, TELEGRAM_USER } from "@/data/products";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HotShop — Premium Digital Content Store" },
      {
        name: "description",
        content:
          "Discover HotShop's exclusive collection of 40 premium digital products. Secure checkout, instant access, orders completed on Telegram.",
      },
      { property: "og:title", content: "HotShop — Premium Digital Content" },
      {
        property: "og:description",
        content:
          "Exclusive collection of 40 premium digital products with instant access.",
      },
    ],
  }),
  component: Home,
});

const trustIcons = [Lock, Zap, Gem];

function Home() {
  const buy = useBuy();
  const { t } = useI18n();
  const trust = [t("secure"), t("instant"), t("premium")];

  const telegramUrl = useMemo(() => {
    const message = `${t("searchPrompt")} ${t("talkToSeller")}`;
    return `https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(message)}`;
  }, [t]);

  const topFeaturedProducts = useMemo(() => {
    const p2 = products.find((p) => p.id === "p2");
    const p3 = products.find((p) => p.id === "p3");
    return [p2, p3].filter((item): item is NonNullable<typeof item> =>
      Boolean(item),
    );
  }, []);

  const beforeP1GridProducts = useMemo(
    () => products.filter((p) => p.id === "p4" || p.id === "p5"),
    [],
  );

  const p1Product = useMemo(() => products.find((p) => p.id === "p1"), []);

  const afterP1GridProducts = useMemo(
    () =>
      products.filter(
        (p) => !["p1", "p2", "p3", "p4", "p5"].includes(p.id),
      ),
    [],
  );

  return (
    <>
      <section className="relative overflow-hidden">
        <img
          src={hero}
          alt=""
          width={1920}
          height={1080}
          className="absolute inset-0 size-full object-cover opacity-35"
        />
        <div className="bg-hero-glow absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="animate-fade-up glass-panel inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground">
            {t("heroBadge")}
          </span>
          <h1 className="animate-fade-up text-gradient-primary mt-6 font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            {t("heroTitle")}
          </h1>
          <p className="animate-fade-up mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            {t("heroSubtitle")}
          </p>
          <div className="animate-fade-up mt-8 flex justify-center">
            <Button asChild size="lg" className="h-12 px-8 shadow-glow">
              <Link to="/" hash="collection">
                {t("viewCollection")}
              </Link>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {trust.map((label, index) => {
              const Icon = trustIcons[index];
              if (!Icon) return null;
              return (
                <li
                  key={label}
                  className="glass-panel flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium sm:text-sm"
                >
                  <Icon className="size-4 text-primary" />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold sm:text-4xl">
            {t("ourProducts")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {t("ourProductsSub")}
          </p>
          <div className="mt-4 flex justify-center">
            <CountdownTimer seconds={900} label="OFFER ENDS IN" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5">
          {topFeaturedProducts.map((p) => (
            <div key={p.id} className="col-span-2">
              <ProductCard product={p} onBuy={buy} />
            </div>
          ))}

          {beforeP1GridProducts.map((p) => (
            <ProductCard key={p.id} product={p} onBuy={buy} />
          ))}

          {p1Product && (
            <div key={p1Product.id} className="col-span-2">
              <ProductCard product={p1Product} onBuy={buy} />
            </div>
          )}

          {afterP1GridProducts.map((p) => (
            <ProductCard key={p.id} product={p} onBuy={buy} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground sm:text-base">
          {t("searchPrompt")}{" "}
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            {t("talkToSeller")}
          </a>
        </p>
      </section>

      <FeaturesSection />
      <CtaSection />
    </>
  );
}
