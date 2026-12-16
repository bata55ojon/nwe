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
        <div className="relative mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-14">
          <span className="animate-fade-up glass-panel inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide text-muted-foreground">
            {t("heroBadge")}
          </span>
          <h1 className="animate-fade-up text-gradient-primary mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="animate-fade-up mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            {t("heroSubtitle")}
          </p>
          <div className="animate-fade-up mt-4 flex justify-center">
            <Button asChild size="lg" className="h-10 px-6 shadow-glow">
              <Link to="/" hash="collection">
                {t("viewCollection")}
              </Link>
            </Button>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 sm:gap-3">
            {trust.map((label, index) => {
              const Icon = trustIcons[index];
              if (!Icon) return null;
              return (
                <li
                  key={label}
                  className="glass-panel flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
                >
                  <Icon className="size-3.5 text-primary" />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              {t("ourProducts")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("ourProductsSub")}
            </p>
          </div>
          <CountdownTimer seconds={900} label="OFFER ENDS IN" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5">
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

        <p className="mt-8 text-center text-sm text-muted-foreground sm:text-base">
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
