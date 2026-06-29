import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Star, ShoppingCart, ShieldCheck, Truck, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { sb } from "@/lib/db";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/locale";
import { useNavigate } from "@tanstack/react-router";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/types";
import { getProductImages } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">
          ← Back to shop
        </Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Couldn't load product</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      </div>
    </SiteLayout>
  ),
});

function ProductDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { t } = useLocale();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  const { data: product, isLoading } = useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data } = await sb
        .from("products")
        .select("*, artisans(*), categories(id, name, slug)")
        .eq("id", id)
        .maybeSingle();
      if (!data) throw notFound();
      return data as Product;
    },
  });

  const { data: related = [] } = useQuery<Product[]>({
    queryKey: ["related", product?.category_id],
    enabled: !!product?.category_id,
    queryFn: async () => {
      const { data } = await sb
        .from("products")
        .select("*, artisans(id, shop_name, district, profile_photo_url)")
        .eq("category_id", product!.category_id)
        .neq("id", id)
        .limit(4);
      return (data ?? []) as Product[];
    },
  });

  if (isLoading || !product) {
    return (
      <SiteLayout>
        <div className="container mx-auto h-96 animate-pulse px-4 py-12" />
      </SiteLayout>
    );
  }

  const images = getProductImages(product.images, product.name);
  const final = Number(product.discount_price ?? product.price);
  const hasDiscount =
    product.discount_price != null && Number(product.discount_price) < Number(product.price);
  const off = hasDiscount ? Math.round((1 - final / Number(product.price)) * 100) : 0;

  const handleBuyNow = async () => {
    await addItem(product.id, qty);
    navigate({ to: "/checkout" });
  };

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-8">
        <nav className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            {t("product.breadcrumb.home")}
          </Link>{" "}
          /{" "}
          <Link to="/shop" className="hover:text-primary">
            {t("product.breadcrumb.shop")}
          </Link>
          {product.categories && (
            <>
              {" "}
              /{" "}
              <Link
                to="/shop"
                search={{ category: product.categories.slug } as never}
                className="hover:text-primary"
              >
                {t(product.categories.name)}
              </Link>
            </>
          )}
          <>
            {" "}
            / <span className="text-foreground">{t(product.name)}</span>
          </>
        </nav>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Images */}
          <div>
            <div className="aspect-square overflow-hidden rounded-3xl bg-muted shadow-card">
              <img
                src={images[activeImg]}
                alt={t(product.name)}
                className="h-full w-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 ${activeImg === i ? "border-primary" : "border-transparent"}`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {product.categories && (
              <span className="text-sm font-semibold uppercase tracking-wider text-terracotta">
                {t(product.categories.name)}
              </span>
            )}
            <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">{t(product.name)}</h1>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-gold text-gold" />
                <span className="font-semibold">{Number(product.rating).toFixed(1)}</span>
              </div>
              <span className="text-muted-foreground">
                ({product.review_count} {t("product.reviews")})
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <div className="font-display text-4xl font-bold">{formatINR(final)}</div>
              {hasDiscount && (
                <>
                  <div className="text-lg text-muted-foreground line-through">
                    {formatINR(product.price)}
                  </div>
                  <span className="rounded-full bg-terracotta/10 px-2 py-1 text-xs font-semibold text-terracotta">
                    {off}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 leading-relaxed text-foreground/85">{t(product.description)}</p>

            {product.artisans && (
              <Link
                to="/artisans"
                className="mt-6 flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 p-4 transition-colors hover:border-primary/30"
              >
                <img
                  src={product.artisans.profile_photo_url ?? ""}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">{t("product.handcraftedBy")}</div>
                  <div className="font-display font-semibold">{product.artisans.shop_name}</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {t(`district.${product.artisans.district}.name`)}, Andhra Pradesh
                  </div>
                </div>
              </Link>
            )}

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-input">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-10 w-10 text-lg"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="h-10 w-10 text-lg"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-muted-foreground">
                {product.stock} {t("product.inStock")}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => void addItem(product.id, qty)}
                className="rounded-full px-8"
              >
                <ShoppingCart className="mr-2 h-4 w-4" /> {t("button.addToCart")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleBuyNow}
                className="rounded-full px-8"
              >
                {t("button.buyNow")}
              </Button>
            </div>

            <div className="mt-8 grid gap-3 border-t border-border pt-6 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" /> {t("product.freeShipping")}
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> {t("product.authenticity")}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              {t("product.youMayAlsoLike")}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </SiteLayout>
  );
}
