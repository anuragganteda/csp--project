import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { sb } from "@/lib/db";
import { useAuth } from "@/lib/auth";
import { useLocale } from "@/lib/locale";
import { formatINR, AP_DISTRICTS } from "@/lib/format";
import { toast } from "sonner";
import type { Artisan, Product, Category } from "@/lib/types";
import { Package, IndianRupee, Star, ShoppingBag, Plus, Pencil, Trash2, X, Users } from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Artisan Dashboard — KalaKart" }] }),
  component: DashboardPage,
});

const artisanSchema = z.object({
  shop_name: z.string().trim().min(2).max(100),
  bio: z.string().trim().max(1000).optional(),
  craft_specialty: z.string().trim().min(2).max(100),
  district: z.string().min(1),
  address: z.string().trim().max(500).optional(),
  profile_photo_url: z.string().trim().url().optional().or(z.literal("")),
});

const productSchema = z.object({
  name: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(2000),
  price: z.coerce.number().positive().max(1000000),
  discount_price: z.coerce.number().nonnegative().max(1000000).optional(),
  stock: z.coerce.number().int().nonnegative().max(100000),
  category_id: z.string().uuid(),
  images: z.string().trim(),
});

function DashboardPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: artisan, isLoading } = useQuery<Artisan | null>({
    queryKey: ["my-artisan", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await sb
        .from("artisans")
        .select("*")
        .eq("auth_user_id", user!.id)
        .maybeSingle();
      return (data ?? null) as Artisan | null;
    },
  });

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="container mx-auto h-96 animate-pulse px-4 py-10" />
      </SiteLayout>
    );
  }

  if (!artisan)
    return (
      <ArtisanOnboarding onCreated={() => qc.invalidateQueries({ queryKey: ["my-artisan"] })} />
    );
  return <ArtisanWorkspace artisan={artisan} />;
}

/* ============== Onboarding ============== */
function ArtisanOnboarding({ onCreated }: { onCreated: () => void }) {
  const { user } = useAuth();
  const { t } = useLocale();
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    try {
      const parsed = artisanSchema.parse(Object.fromEntries(new FormData(e.currentTarget)));
      // 1. Create artisan record linked to auth user
      const { error } = await sb.from("artisans").insert({
        auth_user_id: user!.id,
        shop_name: parsed.shop_name,
        bio: parsed.bio || null,
        craft_specialty: parsed.craft_specialty,
        district: parsed.district,
        address: parsed.address || null,
        profile_photo_url: parsed.profile_photo_url || null,
        state: "Andhra Pradesh",
      });
      if (error) throw error;
      // 2. Grant artisan role
      await sb
        .from("user_roles")
        .insert({ user_id: user!.id, role: "artisan" })
        .then(() => {});
      toast.success("Welcome to KalaKart! Your shop is live.");
      onCreated();
    } catch (err) {
      const msg =
        err instanceof z.ZodError
          ? err.issues[0].message
          : err instanceof Error
            ? err.message
            : "Failed";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SiteLayout>
      <div className="container mx-auto max-w-2xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{t("onboarding.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("onboarding.subtitle")}</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-2xl bg-card p-6 shadow-card">
          <FormField
            name="shop_name"
            label={t("onboarding.shopName")}
            placeholder="e.g. Lakshmi Handlooms"
            required
          />
          <FormField
            name="craft_specialty"
            label={t("onboarding.craftSpecialty")}
            placeholder="e.g. Handloom Sarees"
            required
          />
          <div>
            <label className="mb-1 block text-sm font-medium">{t("onboarding.district")}</label>
            <select
              name="district"
              required
              defaultValue=""
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm"
            >
              <option value="" disabled>
                {t("onboarding.selectDistrict")}
              </option>
              {AP_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {t(`district.${d}.name`)}
                </option>
              ))}
            </select>
          </div>
          <FormField name="address" label={t("onboarding.address")} placeholder="Village, town" />
          <FormField
            name="profile_photo_url"
            label={t("onboarding.profilePhoto")}
            placeholder="https://…"
            type="url"
          />
          <div>
            <label className="mb-1 block text-sm font-medium">{t("onboarding.aboutCraft")}</label>
            <textarea
              name="bio"
              rows={4}
              maxLength={1000}
              placeholder={t("onboarding.bioPlaceholder")}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm"
            />
          </div>
          <Button disabled={saving} type="submit" size="lg" className="w-full rounded-full">
            {saving ? t("onboarding.settingUp") : t("button.openMyShop")}
          </Button>
        </form>
      </div>
    </SiteLayout>
  );
}

/* ============== Workspace ============== */
function ArtisanWorkspace({ artisan }: { artisan: Artisan }) {
  const qc = useQueryClient();
  const { t } = useLocale();
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["my-products", artisan.id],
    queryFn: async () =>
      ((
        await sb
          .from("products")
          .select("*, categories(id, name, slug)")
          .eq("artisan_id", artisan.id)
          .order("created_at", { ascending: false })
      ).data ?? []) as Product[],
  });

  const { data: orderStats } = useQuery({
    queryKey: ["my-order-stats", artisan.id],
    queryFn: async () => {
      const { data } = await sb
        .from("order_items")
        .select("price, quantity, order_id")
        .eq("artisan_id", artisan.id);
      const items = (data as { price: number; quantity: number; order_id: string }[]) ?? [];
      const revenue = items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
      const uniqueOrders = new Set(items.map((i) => i.order_id)).size;
      return { revenue, orderCount: uniqueOrders };
    },
  });

  const stats = [
    { label: t("dashboard.stats.totalProducts"), value: products.length, icon: ShoppingBag },
    { label: t("dashboard.stats.totalOrders"), value: orderStats?.orderCount ?? 0, icon: Package },
    {
      label: t("dashboard.stats.revenue"),
      value: formatINR(orderStats?.revenue ?? 0),
      icon: IndianRupee,
    },
    {
      label: t("dashboard.stats.shopRating"),
      value: Number(artisan.rating).toFixed(1) + " ★",
      icon: Star,
    },
  ];

  const deleteProduct = async (id: string) => {
    if (!confirm(t("dashboard.deleteProductConfirmation"))) return;
    const { error } = await sb.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(t("toast.productDeleted"));
    qc.invalidateQueries({ queryKey: ["my-products"] });
  };

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={artisan.profile_photo_url ?? ""}
              alt=""
              className="h-16 w-16 rounded-2xl object-cover bg-muted"
            />
            <div>
              <h1 className="font-display text-2xl font-bold md:text-3xl">{artisan.shop_name}</h1>
              <p className="text-sm text-muted-foreground">
                {artisan.craft_specialty} · {t(`district.${artisan.district}.name`)}
              </p>
            </div>
          </div>
          <Button onClick={() => setCreating(true)} className="rounded-full">
            <Plus className="mr-2 h-4 w-4" /> {t("dashboard.addProduct")}
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-card p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wide text-muted-foreground">
                  {s.label}
                </span>
                <s.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="font-display text-xl font-bold">{t("dashboard.productHeading")}</h2>
          {products.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-card p-10 text-center shadow-card">
              <p className="text-muted-foreground">
                {t("dashboard.noProducts")} {t("dashboard.noProductsDescription")}
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-2xl bg-card shadow-card">
              <table className="w-full text-sm">
                <thead className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">{t("dashboard.table.product")}</th>
                    <th className="px-4 py-3">{t("dashboard.table.price")}</th>
                    <th className="px-4 py-3">{t("dashboard.table.stock")}</th>
                    <th className="px-4 py-3">{t("dashboard.table.rating")}</th>
                    <th className="px-4 py-3 text-right">{t("dashboard.table.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images?.[0] ?? ""}
                            alt=""
                            className="h-12 w-12 rounded-lg object-cover bg-muted"
                          />
                          <div>
                            <div className="font-semibold">{t(p.name)}</div>
                            {p.categories && (
                              <div className="text-xs text-muted-foreground">
                                {t(p.categories.name)}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">{formatINR(p.discount_price ?? p.price)}</td>
                      <td className="px-4 py-3">{p.stock}</td>
                      <td className="px-4 py-3">
                        ★ {Number(p.rating).toFixed(1)} ({p.review_count})
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setEditing(p)}
                          className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-primary"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => void deleteProduct(p.id)}
                          className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {(creating || editing) && (
        <ProductDialog
          artisanId={artisan.id}
          product={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={() => {
            qc.invalidateQueries({ queryKey: ["my-products"] });
            setCreating(false);
            setEditing(null);
          }}
        />
      )}
    </SiteLayout>
  );
}

/* ============== Product Dialog ============== */
function ProductDialog({
  artisanId,
  product,
  onClose,
  onSaved,
}: {
  artisanId: string;
  product: Product | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const { t } = useLocale();
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () =>
      (await sb.from("categories").select("*").order("display_order")).data ?? [],
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    try {
      const parsed = productSchema.parse(Object.fromEntries(new FormData(e.currentTarget)));
      const images = parsed.images
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean);
      const payload = {
        name: parsed.name,
        description: parsed.description,
        price: parsed.price,
        discount_price:
          parsed.discount_price && parsed.discount_price > 0 ? parsed.discount_price : null,
        stock: parsed.stock,
        category_id: parsed.category_id,
        images,
      };
      if (product) {
        const { error } = await sb.from("products").update(payload).eq("id", product.id);
        if (error) throw error;
        toast.success(t("toast.productUpdated"));
      } else {
        const { error } = await sb.from("products").insert({ artisan_id: artisanId, ...payload });
        if (error) throw error;
        toast.success(t("toast.productAdded"));
      }
      onSaved();
    } catch (err) {
      const msg =
        err instanceof z.ZodError
          ? err.issues[0].message
          : err instanceof Error
            ? err.message
            : t("toast.failed");
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-card p-6 shadow-warm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">
            {product
              ? t("dashboard.editProductDialog.title")
              : t("dashboard.addProductDialog.title")}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <FormField
            name="name"
            label={t("dashboard.productForm.productName")}
            defaultValue={product?.name}
            required
          />
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t("dashboard.productForm.category")}
            </label>
            <select
              name="category_id"
              required
              defaultValue={product?.category_id ?? ""}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm"
            >
              <option value="" disabled>
                {t("dashboard.productForm.selectCategory")}
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {t(c.name)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t("dashboard.productForm.description")}
            </label>
            <textarea
              name="description"
              rows={4}
              required
              minLength={10}
              maxLength={2000}
              defaultValue={product?.description}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              name="price"
              label={t("dashboard.productForm.price")}
              type="number"
              defaultValue={product?.price?.toString()}
              required
            />
            <FormField
              name="discount_price"
              label={t("dashboard.productForm.discount")}
              type="number"
              defaultValue={product?.discount_price?.toString() ?? ""}
            />
            <FormField
              name="stock"
              label={t("dashboard.productForm.stock")}
              type="number"
              defaultValue={product?.stock?.toString() ?? "0"}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t("dashboard.productForm.images")}
            </label>
            <textarea
              name="images"
              rows={3}
              placeholder={t("dashboard.productForm.imagesPlaceholder")}
              defaultValue={product?.images?.join("\n")}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm font-mono"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {t("dashboard.productForm.imagesHelp")}
            </p>
          </div>
          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose} className="rounded-full">
              {t("button.cancel")}
            </Button>
            <Button type="submit" disabled={saving} className="flex-1 rounded-full">
              {saving
                ? t("dashboard.productForm.saving")
                : product
                  ? t("dashboard.productForm.updateProduct")
                  : t("dashboard.productForm.addProduct")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({
  name,
  label,
  type = "text",
  placeholder,
  defaultValue,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
