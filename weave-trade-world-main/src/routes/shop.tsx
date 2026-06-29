import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { sb } from "@/lib/db";
import { useLocale } from "@/lib/locale";
import type { Category, Product } from "@/lib/types";
import { Filter, MapPin } from "lucide-react";
import { AP_DISTRICTS } from "@/lib/format";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  sort: z.enum(["popular", "price-asc", "price-desc", "newest"]).optional(),
  maxPrice: z.coerce.number().optional(),
  district: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: (ctx) => {
    const search = ctx.search as z.infer<typeof searchSchema>;
    const title = search.district
      ? `Shop Handmade Crafts in ${search.district} — KalaKart`
      : "Shop Handmade Crafts — KalaKart";
    return {
      meta: [
        { title },
        {
          name: "description",
          content:
            "Browse authentic handmade products from Indian artisans. Filter by craft, region, price, and popularity.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content:
            "Pottery, handloom, jewelry, paintings, and more — directly from rural Indian artisans.",
        },
      ],
    };
  },
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 12;

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () =>
      (await sb.from("categories").select("*").order("display_order")).data ?? [],
  });

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["shop-products", search],
    queryFn: async () => {
      let q = sb.from("products");

      if (search.district) {
        q = q
          .select(
            "*, artisans!inner(id, shop_name, district, profile_photo_url), categories(id, name, slug)",
          )
          .eq("artisans.district", search.district);
      } else {
        q = q.select(
          "*, artisans(id, shop_name, district, profile_photo_url), categories(id, name, slug)",
        );
      }

      if (search.q) q = q.ilike("name", `%${search.q}%`);
      if (search.category) {
        const cat = (await sb.from("categories").select("id").eq("slug", search.category).single())
          .data;
        if (cat) q = q.eq("category_id", cat.id);
      }
      if (search.maxPrice) q = q.lte("price", search.maxPrice);

      if (search.sort === "price-asc") q = q.order("price", { ascending: true });
      else if (search.sort === "price-desc") q = q.order("price", { ascending: false });
      else if (search.sort === "newest") q = q.order("created_at", { ascending: false });
      else q = q.order("rating", { ascending: false });

      const { data } = await q;
      return (data ?? []) as Product[];
    },
  });

  const paged = useMemo(
    () => products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [products, page],
  );
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));

  const updateSearch = (patch: Partial<z.infer<typeof searchSchema>>) => {
    navigate({
      search: (prev: Record<string, unknown>) => {
        const updated = { ...prev, ...patch };
        // Clean undefined keys
        Object.keys(updated).forEach((key) => {
          if (updated[key] === undefined) {
            delete updated[key];
          }
        });
        return updated as any;
      },
    });
    setPage(1);
  };

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold md:text-4xl">
            {search.q
              ? t("shop.results.search", { q: search.q })
              : search.category
                ? t(categories.find((c) => c.slug === search.category)?.name ?? "Shop")
                : t("shop.title.allCrafts")}
            {search.district &&
              ` ${t("locations.inDistrict", { district: t(`district.${search.district}.name`) })}`}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("shop.results.productsCount", { count: products.length })}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          {/* Sidebar filters */}
          <aside className="space-y-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                <Filter className="h-4 w-4" /> {t("shop.filters.categories")}
              </h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <button
                    onClick={() => updateSearch({ category: undefined })}
                    className={`block w-full rounded px-2 py-1.5 text-left hover:bg-muted ${!search.category ? "bg-muted font-semibold text-primary" : ""}`}
                  >
                    {t("shop.filters.allCategories")}
                  </button>
                </li>
                {categories.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => updateSearch({ category: c.slug })}
                      className={`block w-full rounded px-2 py-1.5 text-left hover:bg-muted ${search.category === c.slug ? "bg-muted font-semibold text-primary" : ""}`}
                    >
                      {t(c.name)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                <MapPin className="h-4 w-4" /> {t("shop.filters.locations")}
              </h3>
              <select
                value={search.district ?? "all"}
                onChange={(e) =>
                  updateSearch({ district: e.target.value === "all" ? undefined : e.target.value })
                }
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="all">{t("shop.filters.allDistricts")}</option>
                {AP_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {t(`district.${d}.name`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider">
                {t("shop.filters.maxPrice")}
              </h3>
              <input
                type="range"
                min="0"
                max="5000"
                step="500"
                value={search.maxPrice ?? 5000}
                onChange={(e) =>
                  updateSearch({
                    maxPrice:
                      parseInt(e.target.value) === 5000 ? undefined : parseInt(e.target.value),
                  })
                }
                className="w-full accent-primary"
              />
              <div className="mt-1 text-xs text-muted-foreground">
                {t("shop.filters.upToPrice", {
                  price: search.maxPrice ?? 5000,
                  plus: !search.maxPrice ? "+" : "",
                })}
              </div>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <select
                value={search.sort ?? "popular"}
                onChange={(e) => updateSearch({ sort: e.target.value as never })}
                className="rounded-full border border-input bg-background px-4 py-2 text-sm"
              >
                <option value="popular">{t("shop.sort.mostPopular")}</option>
                <option value="newest">{t("shop.sort.newest")}</option>
                <option value="price-asc">{t("shop.sort.priceAsc")}</option>
                <option value="price-desc">{t("shop.sort.priceDesc")}</option>
              </select>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-square animate-pulse rounded-2xl bg-muted" />
                ))}
              </div>
            ) : paged.length === 0 ? (
              <div className="rounded-2xl bg-card p-12 text-center">
                <p className="text-lg font-semibold">{t("shop.empty.title")}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("shop.empty.description")}{" "}
                  <Link to="/shop" className="text-primary hover:underline">
                    {t("shop.empty.browseAll")}
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {paged.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                      disabled={page === 1}
                      onClick={() => setPage(page - 1)}
                      className="rounded-full border border-input px-4 py-2 text-sm disabled:opacity-40"
                    >
                      {t("shop.pagination.prev")}
                    </button>
                    <span className="text-sm text-muted-foreground">
                      {t("shop.pagination.info", { page, totalPages })}
                    </span>
                    <button
                      disabled={page === totalPages}
                      onClick={() => setPage(page + 1)}
                      className="rounded-full border border-input px-4 py-2 text-sm disabled:opacity-40"
                    >
                      {t("shop.pagination.next")}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
