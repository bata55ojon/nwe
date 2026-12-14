import { useState, type MouseEvent } from "react";
import { Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VideoOverlay } from "@/components/site/VideoOverlay";
import { BundleDialog } from "@/components/site/BundleDialog";
import { useI18n } from "@/i18n";
import { useCurrency } from "@/CurrencyContext";
import type { Product } from "@/data/products";

export function ProductCard({
  product,
  onBuy,
}: {
  product: Product;
  onBuy: (product: Product) => void;
}) {
  const { t } = useI18n();
  const { formatPrice } = useCurrency();
  const [bundleOpen, setBundleOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const hasBundle = (product.subProducts?.length ?? 0) > 0;

  const handleClick = () => {
    if (hasBundle) setBundleOpen(true);
    else onBuy(product);
  };

  const handleTogglePlay = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!product.video) return;
    setIsPlaying((prev) => !prev);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-gradient-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
      <div className="relative aspect-4/3 w-full overflow-hidden bg-black">
        {isPlaying && product.video ? (
          <video
            src={product.video}
            poster={product.poster || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${product.name} cover video`}
            className="size-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={handleClick}
            className="relative block size-full overflow-hidden"
            aria-label={`${product.name} — buy`}
          >
            {product.poster ? (
              <img
                src={product.poster}
                alt={`${product.name} cover`}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-muted text-xs text-muted-foreground">
                {product.name}
              </div>
            )}
          </button>
        )}

        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-gradient-primary px-3 py-1 text-[10px] font-bold tracking-widest text-primary-foreground shadow-glow">
          PREMIUM
        </span>

        {!isPlaying && (
          <VideoOverlay seed={Number(product.id.replace(/\D/g, "")) || 1} />
        )}

        {product.video && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? `Stop ${product.name} video` : `Play ${product.name} video`}
            className="absolute bottom-3 right-3 z-20 flex size-10 items-center justify-center rounded-full bg-black/75 text-white shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-black"
          >
            {isPlaying ? (
              <Square className="size-4 fill-current" />
            ) : (
              <Play className="ml-0.5 size-4 fill-current" />
            )}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <button type="button" onClick={handleClick} className="min-w-0 text-left">
          <h3 className="truncate text-base font-bold">{product.name}</h3>
        </button>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="text-xl font-extrabold text-primary">
            {formatPrice(product.price)}
          </span>
          <Button size="sm" onClick={handleClick}>
            {t("buyNow")}
          </Button>
        </div>
      </div>

      <BundleDialog
        product={bundleOpen ? product : null}
        onOpenChange={setBundleOpen}
        onBuy={(item) => {
          setBundleOpen(false);
          onBuy(item);
        }}
      />
    </article>
  );
}
