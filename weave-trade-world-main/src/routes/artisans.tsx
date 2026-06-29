import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Star, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { sb } from "@/lib/db";
import { AP_DISTRICTS } from "@/lib/format";
import type { Artisan } from "@/lib/types";
import { z } from "zod";

const searchSchema = z.object({
  district: z.string().optional(),
});

export const Route = createFileRoute("/artisans")({
  validateSearch: searchSchema,
  head: (ctx) => {
    const search = ctx.search as z.infer<typeof searchSchema>;
    const title = search.district
      ? `Artisans in ${search.district} — KalaKart`
      : "Our Artisans — KalaKart";
    return {
      meta: [
        { title },
        {
          name: "description",
          content:
            "Meet the potters, weavers, painters, and craft makers from across Andhra Pradesh. Browse and support them directly.",
        },
        { property: "og:title", content: title },
        { property: "og:description", content: "Talented makers from across rural India." },
      ],
    };
  },
  component: ArtisansPage,
});

function ArtisansPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const district = search.district ?? "all";

  const setDistrict = (d: string) => {
    navigate({ search: { district: d === "all" ? undefined : d } });
  };

  const { data: artisans = [], isLoading } = useQuery<Artisan[]>({
    queryKey: ["artisans", district],
    queryFn: async () => {
      let q = sb.from("artisans").select("*").order("rating", { ascending: false });
      if (district !== "all") q = q.eq("district", district);
      return ((await q).data ?? []) as Artisan[];
    },
  });

  return (
    <SiteLayout>
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Our Artisan Directory</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Discover the talented makers behind every KalaKart product — from the temples of
            Tirupati to the looms of Pochampally.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <label className="text-sm font-semibold">Filter by district:</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="rounded-full border border-input bg-background px-4 py-2 text-sm"
          >
            <option value="all">All Districts ({AP_DISTRICTS.length})</option>
            {AP_DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <span className="ml-auto text-sm text-muted-foreground">{artisans.length} artisans</span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : artisans.length === 0 ? (
          <div className="rounded-2xl bg-card p-12 text-center">
            <p className="font-semibold">No artisans in {district} yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Try another district or view all.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {artisans.map((a) => (
              <article
                key={a.id}
                className="rounded-2xl bg-card p-6 shadow-card transition-all hover:shadow-warm"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={a.profile_photo_url ?? ""}
                    alt={a.shop_name}
                    className="h-20 w-20 rounded-2xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-bold">{a.shop_name}</h3>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {a.district}, {a.state}
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-semibold text-gold-foreground">
                      <Star className="h-3 w-3 fill-gold text-gold" /> {Number(a.rating).toFixed(1)}
                    </div>
                  </div>
                </div>
                {a.craft_specialty && (
                  <div className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {a.craft_specialty}
                  </div>
                )}
                <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{a.bio}</p>
                <div className="mt-3 text-xs font-semibold text-terracotta">
                  {a.total_sales} sales
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
