import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, MapPin, Store, ShoppingBag, Compass, Sparkles, Map } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { sb } from "@/lib/db";
import { useLocale } from "@/lib/locale";
import { AP_DISTRICTS_DATA } from "@/lib/format";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Craft Locations & Heritage Map — KalaKart" },
      {
        name: "description",
        content:
          "Explore the rich heritage of handmade crafts across Andhra Pradesh's 21 districts. Discover weavers, potters, and painters near you.",
      },
      { property: "og:title", content: "Craft Locations & Heritage Map — KalaKart" },
      { property: "og:description", content: "Explore traditional art and crafts by district." },
    ],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useLocale();

  // Query artisans to get active counts per district dynamically
  const { data: artisanCounts = {} } = useQuery<Record<string, number>>({
    queryKey: ["artisan-counts-by-district"],
    queryFn: async () => {
      const { data } = await sb.from("artisans").select("district");
      const counts: Record<string, number> = {};
      if (data) {
        data.forEach((a: { district: string }) => {
          counts[a.district] = (counts[a.district] || 0) + 1;
        });
      }
      return counts;
    },
  });

  // Filter districts based on search query
  const filteredDistricts = AP_DISTRICTS_DATA.filter((district) => {
    const query = searchQuery.toLowerCase();
    const name = t(`district.${district.name}.name`).toLowerCase();
    const specialty = t(`district.${district.name}.specialty`).toLowerCase();
    const tagline = t(`district.${district.name}.tagline`).toLowerCase();
    const description = t(`district.${district.name}.description`).toLowerCase();
    return (
      name.includes(query) ||
      specialty.includes(query) ||
      tagline.includes(query) ||
      description.includes(query) ||
      district.name.toLowerCase().includes(query) ||
      district.specialty.toLowerCase().includes(query) ||
      district.description.toLowerCase().includes(query)
    );
  });

  return (
    <SiteLayout>
      {/* Hero section */}
      <section className="relative overflow-hidden bg-gradient-hero py-16">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--terracotta)_30%,transparent),transparent_50%)]" />
        <div className="container relative mx-auto px-4 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-terracotta/30 bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            <Compass className="h-3 w-3" /> {t("locations.hero.label")}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
            Explore{" "}
            <span className="text-gradient-warm">
              {t("locations.hero.title").replace("Explore ", "")}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t("locations.hero.description")}
          </p>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="border-y border-border/60 bg-secondary/40">
        <div className="container mx-auto grid gap-6 px-4 py-8 sm:grid-cols-3 text-center">
          <div>
            <div className="font-display text-3xl font-bold text-terracotta">21</div>
            <div className="text-sm font-semibold text-foreground">
              {t("locations.stats.uniqueDistricts")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{t("home.stats.districts")}</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-terracotta">100%</div>
            <div className="text-sm font-semibold text-foreground">
              {t("locations.stats.directToHome")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("home.value.directFromArtisans.description")}
            </div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-terracotta">GI Tagged</div>
            <div className="text-sm font-semibold text-foreground">
              {t("locations.stats.giTagged")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {t("home.value.authenticHandmade.description")}
            </div>
          </div>
        </div>
      </section>

      {/* Main content directory */}
      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto mb-10 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder={t("locations.search.placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-input bg-background py-3 pl-12 pr-6 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-sm"
            />
          </div>
          <div className="mt-3 text-center text-xs text-muted-foreground">
            {t("locations.search.summary", {
              count: filteredDistricts.length,
              total: AP_DISTRICTS_DATA.length,
            })}
          </div>
        </div>

        {filteredDistricts.length === 0 ? (
          <div className="rounded-3xl bg-card p-16 text-center shadow-card border border-border/40 max-w-lg mx-auto">
            <Map className="mx-auto h-12 w-12 text-muted-foreground/60" />
            <h3 className="mt-4 font-display text-xl font-semibold">
              {t("locations.noMatch.title")}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("locations.noMatch.description")}
            </p>
            <Button
              onClick={() => setSearchQuery("")}
              variant="outline"
              className="mt-6 rounded-full"
            >
              {t("locations.noMatch.clear")}
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDistricts.map((district) => {
              const count = artisanCounts[district.name] || 0;
              return (
                <article
                  key={district.name}
                  className="group relative overflow-hidden rounded-2xl bg-card p-6 shadow-card border border-border/40 transition-all hover:shadow-warm hover:-translate-y-1"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-terracotta/10 p-1.5 text-terracotta">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {t(`district.${district.name}.name`)}
                      </h3>
                    </div>
                    {count > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">
                        <Store className="h-3 w-3" /> {count}{" "}
                        {count === 1
                          ? t("locations.artisanCountSingular")
                          : t("locations.artisanCountPlural")}
                      </span>
                    )}
                  </div>

                  <div className="mt-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Sparkles className="h-3 w-3 text-primary" />{" "}
                      {t(`district.${district.name}.specialty`)}
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-medium text-terracotta uppercase tracking-wider">
                    {t(`district.${district.name}.tagline`)}
                  </p>

                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {t(`district.${district.name}.description`)}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="rounded-full border-terracotta/40 hover:bg-terracotta/5"
                    >
                      <Link to="/shop" search={{ district: district.name } as any}>
                        <ShoppingBag className="mr-1.5 h-3.5 w-3.5" /> {t("locations.shopProducts")}
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="default" className="rounded-full">
                      <Link to="/artisans" search={{ district: district.name } as any}>
                        <Store className="mr-1.5 h-3.5 w-3.5" /> {t("locations.meetArtisans")}
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
