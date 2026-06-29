import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2, ShoppingBag } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { useLocale } from "@/lib/locale";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — KalaKart" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart();
  const { user } = useAuth();
  const { t } = useLocale();
  const delivery = subtotal > 0 && subtotal < 999 ? 80 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  if (!user) {
    return (
      <SiteLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
          <h1 className="mt-4 font-display text-3xl font-bold">{t("cart.signInTitle")}</h1>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/auth">{t("cart.signInButton")}</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  if (items.length === 0) {
    return (
      <SiteLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
          <h1 className="mt-4 font-display text-3xl font-bold">{t("cart.emptyTitle")}</h1>
          <p className="mt-2 text-muted-foreground">{t("cart.emptyDescription")}</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/shop">{t("cart.browseCrafts")}</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-10">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{t("cart.heading")}</h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {items.map((item) => {
              const p = item.products;
              if (!p) return null;
              const price = Number(p.discount_price ?? p.price);
              return (
                <div key={item.id} className="flex gap-4 rounded-2xl bg-card p-4 shadow-card">
                  <Link
                    to="/product/$id"
                    params={{ id: p.id }}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted"
                  >
                    <img
                      src={p.images?.[0] ?? ""}
                      alt={t(p.name)}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <Link
                      to="/product/$id"
                      params={{ id: p.id }}
                      className="font-semibold hover:text-primary"
                    >
                      {t(p.name)}
                    </Link>
                    {p.artisans && (
                      <div className="text-xs text-muted-foreground">By {p.artisans.shop_name}</div>
                    )}
                    <div className="mt-1 font-display font-bold">{formatINR(price)}</div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-input">
                        <button
                          onClick={() => void updateQty(item.id, item.quantity - 1)}
                          className="h-8 w-8 text-lg"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => void updateQty(item.id, item.quantity + 1)}
                          className="h-8 w-8 text-lg"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => void removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive"
                        aria-label="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="h-fit rounded-2xl bg-card p-6 shadow-card">
            <h3 className="font-display text-xl font-bold">{t("cart.orderSummary")}</h3>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt>{t("cart.subtotal")}</dt>
                <dd>{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t("cart.delivery")}</dt>
                <dd>
                  {delivery === 0 ? (
                    <span className="text-primary">{t("cart.free")}</span>
                  ) : (
                    formatINR(delivery)
                  )}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>{t("cart.tax")}</dt>
                <dd>{formatINR(tax)}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
              <span className="font-semibold">{t("cart.total")}</span>
              <span className="font-display text-2xl font-bold">{formatINR(total)}</span>
            </div>
            <Button asChild size="lg" className="mt-6 w-full rounded-full">
              <Link to="/checkout">{t("cart.proceedToCheckout")}</Link>
            </Button>
            <Link
              to="/shop"
              className="mt-3 block text-center text-sm text-muted-foreground hover:text-primary"
            >
              {t("cart.continueShopping")}
            </Link>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
