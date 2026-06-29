import { Link } from "@tanstack/react-router";
import { Star, ShoppingCart } from "lucide-react";
import { formatINR } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/locale";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { getProductImages } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { t } = useLocale();
  const img = getProductImages(product.images, product.name)[0];
  const finalPrice = Number(product.discount_price ?? product.price);
  const hasDiscount =
    product.discount_price != null && Number(product.discount_price) < Number(product.price);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-card transition-all hover:shadow-warm">
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={img}
            alt={t(product.name)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {product.artisans && (
          <p className="text-xs text-muted-foreground">By {product.artisans.shop_name}</p>
        )}
        <Link to="/product/$id" params={{ id: product.id }} className="mt-1">
          <h3 className="line-clamp-2 text-sm font-semibold text-foreground hover:text-primary">
            {t(product.name)}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-1 text-xs">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="font-semibold">{Number(product.rating).toFixed(1)}</span>
          <span className="text-muted-foreground">({product.review_count})</span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <div className="font-display text-lg font-bold text-foreground">
              {formatINR(finalPrice)}
            </div>
            {hasDiscount && (
              <div className="text-xs text-muted-foreground line-through">
                {formatINR(product.price)}
              </div>
            )}
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => void addItem(product.id)}
            className="rounded-full text-primary hover:bg-primary hover:text-primary-foreground"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
