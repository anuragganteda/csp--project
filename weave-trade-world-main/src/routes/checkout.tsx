import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { sb } from "@/lib/db";
import { useLocale } from "@/lib/locale";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — KalaKart" }] }),
  component: CheckoutPage,
});

const schema = z.object({
  full_name: z.string().trim().min(2).max(100),
  mobile: z.string().trim().min(10).max(15),
  shipping_address: z.string().trim().min(5).max(500),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "6-digit PIN code"),
});

function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, clear } = useCart();
  const { t } = useLocale();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const delivery = subtotal > 0 && subtotal < 999 ? 80 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  if (!user) {
    return (
      <SiteLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">{t("checkout.signInTitle")}</h1>
          <Button asChild className="mt-4 rounded-full">
            <Link to="/auth">{t("button.signIn")}</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  if (items.length === 0 && !done) {
    return (
      <SiteLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">{t("checkout.emptyCart")}</h1>
          <Button asChild className="mt-4 rounded-full">
            <Link to="/shop">{t("checkout.shopNow")}</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  if (done) {
    return (
      <SiteLayout>
        <div className="container mx-auto max-w-lg px-4 py-24 text-center">
          <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
          <h1 className="mt-6 font-display text-3xl font-bold">{t("checkout.orderPlaced")}</h1>
          <p className="mt-2 text-muted-foreground">
            {t("checkout.orderPlacedDescription", { orderNumber: done.slice(0, 8) })}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild className="rounded-full">
              <Link to="/orders">{t("checkout.viewOrders")}</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/shop">{t("checkout.keepShopping")}</Link>
            </Button>
          </div>
        </div>
      </SiteLayout>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPlacing(true);
    try {
      const fd = new FormData(e.currentTarget);
      const addr = schema.parse(Object.fromEntries(fd));

      const { data: order, error } = await sb
        .from("orders")
        .insert({
          user_id: user.id,
          ...addr,
          subtotal,
          delivery_fee: delivery,
          tax,
          total,
          payment_method: "COD",
        })
        .select()
        .single();
      if (error) throw error;

      const orderItems = items
        .filter((i) => i.products)
        .map((i) => ({
          order_id: order.id,
          product_id: i.product_id,
          artisan_id: i.products!.artisan_id,
          name: i.products!.name,
          image_url: i.products!.images?.[0] ?? null,
          price: Number(i.products!.discount_price ?? i.products!.price),
          quantity: i.quantity,
        }));
      const { error: oiErr } = await sb.from("order_items").insert(orderItems);
      if (oiErr) throw oiErr;

      await clear();
      setDone(order.id);
    } catch (err) {
      const msg =
        err instanceof z.ZodError
          ? err.issues[0].message
          : err instanceof Error
            ? err.message
            : "Order failed";
      toast.error(msg);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-10">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{t("checkout.title")}</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6 rounded-2xl bg-card p-6 shadow-card">
            <h2 className="font-display text-xl font-bold">{t("checkout.shippingDetails")}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                name="full_name"
                label={t("checkout.field.fullName")}
                placeholder={t("auth.placeholder.fullName")}
              />
              <Field
                name="mobile"
                label={t("checkout.field.mobileNumber")}
                placeholder={t("auth.placeholder.mobile")}
              />
            </div>
            <Field
              name="shipping_address"
              label={t("checkout.field.streetAddress")}
              placeholder="House no., street, area"
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <Field name="city" label={t("checkout.field.city")} placeholder="Vijayawada" />
              <Field
                name="state"
                label={t("checkout.field.state")}
                placeholder="Andhra Pradesh"
                defaultValue="Andhra Pradesh"
              />
              <Field name="pincode" label={t("checkout.field.pinCode")} placeholder="500001" />
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <div className="text-sm font-semibold">{t("checkout.payment.method")}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {t("checkout.payment.description")}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-2xl bg-card p-6 shadow-card">
            <h3 className="font-display text-xl font-bold">{t("cart.orderSummary")}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {items.map(
                (it) =>
                  it.products && (
                    <li key={it.id} className="flex justify-between gap-2">
                      <span className="line-clamp-1">
                        {t(it.products.name)} × {it.quantity}
                      </span>
                      <span className="shrink-0">
                        {formatINR(
                          Number(it.products.discount_price ?? it.products.price) * it.quantity,
                        )}
                      </span>
                    </li>
                  ),
              )}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt>{t("cart.subtotal")}</dt>
                <dd>{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t("cart.delivery")}</dt>
                <dd>{delivery === 0 ? t("cart.free") : formatINR(delivery)}</dd>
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
            <Button type="submit" disabled={placing} size="lg" className="mt-6 w-full rounded-full">
              {placing
                ? t("checkout.placingOrder")
                : t("checkout.placeOrder", { total: formatINR(total) })}
            </Button>
          </aside>
        </form>
      </div>
    </SiteLayout>
  );
}

function Field({
  name,
  label,
  placeholder,
  defaultValue,
}: {
  name: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
