import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Users, Package, ArrowRight, Filter } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { sb } from "@/lib/db";
import { useLocale } from "@/lib/locale";
import type { Product, Artisan, Category } from "@/lib/types";

// Indian states with cultural heritage information
const INDIAN_STATES = [
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    emoji: "🏛️",
    description:
      "Known for Kalamkari paintings, Kondapalli toys, and beautiful handloom sarees like Pochampally and Gadwal.",
    famousCrafts: ["Kalamkari", "Pochampally Sarees", "Kondapalli Toys", "Bidriware"],
    color: "from-blue-500 to-purple-600",
  },
  {
    id: "telangana",
    name: "Telangana",
    emoji: "🎭",
    description:
      "Home to Pochampally Ikat, Nirmal paintings, and Dokra metal crafts from tribal communities.",
    famousCrafts: ["Pochampally Ikat", "Nirmal Paintings", "Dokra Metal Crafts", "Bidanware"],
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    emoji: "🏰",
    description:
      "Famous for blue pottery, block printing, colorful tie-dye (Bandhani), and intricate mirror work embroidery.",
    famousCrafts: [
      "Blue Pottery",
      "Block Printing",
      "Bandhani",
      "Mirror Work",
      "Miniature Paintings",
    ],
    color: "from-orange-500 to-red-600",
  },
  {
    id: "gujarat",
    name: "Gujarat",
    emoji: "🪷",
    description:
      "Renowned for Patola silk sarees, Kutch embroidery, bead work, and colorful Bandhani textiles.",
    famousCrafts: ["Patola Sarees", "Kutch Embroidery", "Bead Work", "Bandhani", "Terracotta"],
    color: "from-teal-500 to-cyan-600",
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    emoji: "🕌",
    description:
      "Home of Chikankari embroidery from Lucknow, Banarasi silk sarees, and brassware from Moradabad.",
    famousCrafts: ["Chikankari", "Banarasi Sarees", "Brassware", "Zardozi", "Wood Carving"],
    color: "from-amber-500 to-yellow-600",
  },
  {
    id: "karnataka",
    name: "Karnataka",
    emoji: "🌺",
    description:
      "Known for Mysore silk sarees, sandalwood carvings, and traditional Channapatna toys.",
    famousCrafts: ["Mysore Silk", "Sandalwood Carvings", "Channapatna Toys", "Ilkal Sarees"],
    color: "from-red-500 to-pink-600",
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    emoji: "🛕",
    description:
      "Famous for Kanchipuram silk sarees, Tanjore paintings, and bronze statues from Swamimalai.",
    famousCrafts: ["Kanchipuram Silk", "Tanjore Paintings", "Bronze Statues", "Stone Carvings"],
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    emoji: "🎨",
    description:
      "Known for Baluchari sarees, terracotta temples, Kantha embroidery, and Dokra metal crafts.",
    famousCrafts: ["Baluchari Sarees", "Kantha Embroidery", "Dokra Crafts", "Terracotta"],
    color: "from-emerald-500 to-green-600",
  },
];

export const Route = createFileRoute("/explore-regions")({
  head: () => ({
    meta: [
      { title: "Explore by Region — KalaKart" },
      {
        name: "description",
        content:
          "Discover artisans and handmade crafts by region across India. Explore traditional crafts, local artisans, and cultural heritage.",
      },
    ],
  }),
  component: ExploreByRegion,
});

function ExploreByRegion() {
  const { t } = useLocale();
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await sb.from("categories").select("*").order("display_order");
      return (data ?? []) as Category[];
    },
  });

  const { data: artisans = [] } = useQuery<Artisan[]>({
    queryKey: ["artisans-by-region", selectedState],
    queryFn: async () => {
      if (!selectedState) return [];
      const { data } = await sb
        .from("artisans")
        .select("*")
        .ilike(
          "state",
          selectedState
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" "),
        );
      return (data ?? []) as Artisan[];
    },
    enabled: !!selectedState,
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["products-by-region", selectedState, selectedCategory],
    queryFn: async () => {
      if (!selectedState) return [];
      let query = sb
        .from("products")
        .select("*, artisans!inner(*), categories!inner(*)")
        .eq("is_active", true);

      // Filter by state through artisan
      const stateName = selectedState
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      query = query.ilike("artisans.state", stateName);

      // Filter by category if selected
      if (selectedCategory) {
        query = query.eq("category_id", selectedCategory);
      }

      const { data } = await query.order("rating", { ascending: false }).limit(12);
      return (data ?? []) as Product[];
    },
    enabled: !!selectedState,
  });

  const selectedStateData = INDIAN_STATES.find((s) => s.id === selectedState);

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold md:text-5xl text-foreground mb-4">
            🌍 Explore by Region
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the rich cultural heritage of India through its traditional crafts and talented
            artisans. Select a region to explore local masterpieces.
          </p>
        </div>

        {/* Region Cards */}
        {!selectedState && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {INDIAN_STATES.map((state) => (
              <button
                key={state.id}
                onClick={() => setSelectedState(state.id)}
                className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${state.color} opacity-10 group-hover:opacity-20 transition-opacity`}
                />
                <div className="relative p-6 text-left">
                  <div className="text-4xl mb-3">{state.emoji}</div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {state.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{state.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1">
                    {state.famousCrafts.slice(0, 2).map((craft) => (
                      <span key={craft} className="text-xs bg-muted px-2 py-1 rounded-full">
                        {craft}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center text-sm font-semibold text-primary">
                    Explore{" "}
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Selected Region View */}
        {selectedState && selectedStateData && (
          <>
            {/* Back Button */}
            <Button
              variant="outline"
              onClick={() => {
                setSelectedState(null);
                setSelectedCategory(null);
              }}
              className="mb-6"
            >
              ← Back to All Regions
            </Button>

            {/* Region Header */}
            <div
              className={`mb-12 rounded-3xl bg-gradient-to-r ${selectedStateData.color} p-8 md:p-12 text-white`}
            >
              <div className="flex items-start gap-6">
                <div className="text-6xl">{selectedStateData.emoji}</div>
                <div className="flex-1">
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                    {selectedStateData.name}
                  </h2>
                  <p className="text-lg opacity-90 mb-6">{selectedStateData.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedStateData.famousCrafts.map((craft) => (
                      <span key={craft} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                        {craft}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Filter by Craft:</span>
              <Button
                variant={!selectedCategory ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                All Crafts
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.name}
                </Button>
              ))}
            </div>

            {/* Local Artisans */}
            {artisans.length > 0 && (
              <div className="mb-12">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Users className="h-6 w-6 text-terracotta" />
                  Local Artisans ({artisans.length})
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {artisans.map((artisan) => (
                    <div
                      key={artisan.id}
                      className="rounded-2xl bg-card p-6 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={artisan.profile_photo_url || ""}
                          alt={artisan.shop_name}
                          className="h-16 w-16 rounded-full object-cover bg-muted"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-lg font-semibold text-foreground">
                            {artisan.shop_name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {artisan.craft_specialty || "Various Crafts"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            📍 {artisan.district}, {artisan.state}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-sm">
                            <span className="text-terracotta font-semibold">
                              ★ {Number(artisan.rating).toFixed(1)}
                            </span>
                            <span className="text-muted-foreground">
                              • {artisan.total_sales} sales
                            </span>
                          </div>
                        </div>
                      </div>
                      <Link to={`/artisans/${artisan.id}`}>
                        <Button className="w-full mt-4 rounded-full bg-gradient-to-r from-terracotta to-gold text-white">
                          Visit Artisan Shop
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Regional Products */}
            {products.length > 0 && (
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Package className="h-6 w-6 text-terracotta" />
                  Handmade Products ({products.length})
                </h3>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {artisans.length === 0 && products.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  No artisans or products found
                </h3>
                <p className="text-muted-foreground">
                  We're still discovering artisans from this region. Check back soon!
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </SiteLayout>
  );
}
