import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { sb } from "@/lib/db";
import { useAuth } from "@/lib/auth";
import { useLocale } from "@/lib/locale";
import { formatINR } from "@/lib/format";
import type { Order } from "@/lib/types";
import { Package } from "lucide-react";

export const Route = createFileRoute("/_authenticated/orders")({
  head: () => ({ meta: [{ title: "My Orders — KalaKart" }] }),
  component: OrdersPage,
});

type OrderWithItems = Order & {
  order_items?: {
    id: string;
    name: string;
    image_url: string | null;
    price: number;
    quantity: number;
  }[];
};

function OrdersPage() {
  const { user } = useAuth();
  const { t } = useLocale();
  const { data: orders = [], isLoading } = useQuery<OrderWithItems[]>({
    queryKey: ["orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await sb
        .from("orders")
        .select("*, order_items(id, name, image_url, price, quantity)")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return (data ?? []) as OrderWithItems[];
    },
  });

  return (
    <SiteLayout>
      <div className="container mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{t("orders.title")}</h1>

        {isLoading ? (
          <div className="mt-8 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-32 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-card p-12 text-center shadow-card">
            <Package className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 font-semibold">{t("orders.noOrders")}</p>
            <Link to="/shop" className="mt-2 inline-block text-primary hover:underline">
              {t("orders.discoverCrafts")}
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="rounded-2xl bg-card p-5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-3">
                  <div>
                    <div className="font-mono text-xs text-muted-foreground">
                      {t("orders.orderId", { orderId: o.id.slice(0, 8) })}
                    </div>
                    <div className="text-sm">
                      {new Date(o.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                      {t("order.status." + o.status.toLowerCase())}
                    </span>
                    <div className="mt-1 font-display text-lg font-bold">{formatINR(o.total)}</div>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  {o.order_items?.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 text-sm">
                      <img
                        src={it.image_url ?? ""}
                        alt=""
                        className="h-12 w-12 rounded-lg bg-muted object-cover"
                      />
                      <span className="flex-1">
                        {t(it.name)} × {it.quantity}
                      </span>
                      <span>{formatINR(it.price * it.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  {t("orders.shipTo", {
                    address: `${o.full_name}, ${o.shipping_address}, ${o.city}, ${o.state} - ${o.pincode}`,
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
