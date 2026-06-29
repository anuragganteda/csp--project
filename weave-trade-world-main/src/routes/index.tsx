import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Sparkles,
  Heart,
  Award,
  Truck,
  HandHeart,
  Users,
  Package,
  Heart as HeartIcon,
  Globe,
} from "lucide-react";
import { useState, useEffect } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { sb } from "@/lib/db";
import { useLocale } from "@/lib/locale";
import type { Category, Product, Artisan } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KalaKart — Handmade by India's Artisans" },
      {
        name: "description",
        content:
          "Empowering artisans, connecting traditions. Shop authentic pottery, handloom, paintings, and crafts directly from rural Indian artisans.",
      },
      { property: "og:title", content: "KalaKart — Handmade by India's Artisans" },
      { property: "og:description", content: "Empowering artisans, connecting traditions." },
    ],
  }),
  component: HomePage,
});

const TESTIMONIALS = [
  {
    name: "Anjali R.",
    city: "Bengaluru",
    text: "The Pochampally saree I bought is exquisite. Knowing it came directly from the weaver makes it priceless.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120",
  },
  {
    name: "Rohan M.",
    city: "Mumbai",
    text: "Beautiful handmade pottery, packaged with so much care. KalaKart has become my go-to gift shop.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120",
  },
  {
    name: "Priya S.",
    city: "Delhi",
    text: "I love that every piece tells a story. The Kalamkari wall hanging is the centerpiece of our living room.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120",
  },
];

function HomePage() {
  const { t } = useLocale();
  const [contributeOpen, setContributeOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<string>("500");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isContributing, setIsContributing] = useState(false);

  // Community metrics state
  const [communityMetrics, setCommunityMetrics] = useState({
    artisans: 524,
    products: 12450,
    donations: 87500,
    villages: 89,
  });

  const handleContribute = async () => {
    const amount = selectedAmount === "custom" ? customAmount : selectedAmount;
    if (!amount || Number(amount) <= 0) return;

    setIsContributing(true);
    try {
      // TODO: Integrate with actual payment system
      // For now, simulate a successful contribution
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert(
        `Thank you for your contribution of ₹${amount}! Your support helps preserve India's craft heritage.`,
      );
      setContributeOpen(false);
      setSelectedAmount("500");
      setCustomAmount("");

      // Simulate real-time update
      setCommunityMetrics((prev) => ({
        ...prev,
        donations: prev.donations + Number(amount),
      }));
    } catch (error) {
      console.error("Contribution failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsContributing(false);
    }
  };

  // Simulate real-time updates for community metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setCommunityMetrics((prev) => {
        const increment = Math.random() > 0.7;
        if (!increment) return prev;

        return {
          ...prev,
          products: prev.products + Math.floor(Math.random() * 3),
          donations: prev.donations + Math.floor(Math.random() * 500),
        };
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await sb.from("categories").select("*").order("display_order");
      return (data ?? []) as Category[];
    },
  });

  const { data: featured = [] } = useQuery<Product[]>({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const { data } = await sb
        .from("products")
        .select("*, artisans(id, shop_name, district, profile_photo_url)")
        .order("rating", { ascending: false })
        .limit(8);
      return (data ?? []) as Product[];
    },
  });

  const { data: topArtisans = [] } = useQuery<Artisan[]>({
    queryKey: ["top-artisans"],
    queryFn: async () => {
      const { data } = await sb
        .from("artisans")
        .select("*")
        .order("total_sales", { ascending: false })
        .limit(6);
      return (data ?? []) as Artisan[];
    },
  });

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--terracotta)_30%,transparent),transparent_50%),radial-gradient(circle_at_70%_60%,color-mix(in_oklab,var(--gold)_25%,transparent),transparent_50%)]" />
        <div className="container relative mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-terracotta/30 bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
              <Sparkles className="h-3 w-3" /> {t("home.hero.label")}
            </span>
            <h1 className="mt-4 font-display text-5xl font-bold leading-tight text-foreground md:text-6xl lg:text-7xl">
              {t("home.hero.headline").split(", ")[0]}
              <br />
              <span className="text-gradient-warm">{t("home.hero.headline").split(", ")[1]}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              {t("home.hero.description")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-primary px-8 text-base">
                <Link to="/shop">
                  {t("home.hero.shopNow")} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-terracotta/40 px-8 text-base"
              >
                <Link to="/dashboard">{t("home.hero.becomeSeller")}</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 text-sm">
              <div>
                <div className="font-display text-2xl font-bold text-terracotta">500+</div>
                <div className="text-xs text-muted-foreground">{t("home.stats.artisans")}</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-terracotta">10K+</div>
                <div className="text-xs text-muted-foreground">{t("home.stats.products")}</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-terracotta">21</div>
                <div className="text-xs text-muted-foreground">{t("home.stats.districts")}</div>
              </div>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -left-4 top-8 h-72 w-56 overflow-hidden rounded-3xl shadow-warm">
              <img
                src="https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=600"
                alt="Pottery"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-0 top-0 h-56 w-44 overflow-hidden rounded-3xl shadow-warm">
              <img
                src="https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=600"
                alt="Jewelry"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-12 h-56 w-64 overflow-hidden rounded-3xl shadow-warm">
              <img
                src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600"
                alt="Handloom"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -right-2 bottom-12 h-44 w-44 overflow-hidden rounded-3xl shadow-warm">
              <img
                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"
                alt="Paintings"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Community Support Meter */}
      <section className="border-y border-border/60 bg-gradient-to-r from-terracotta/5 via-gold/5 to-terracotta/5">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold md:text-4xl text-foreground">
              {t("home.community.heading")}
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              {t("home.community.message")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="text-center p-6 rounded-2xl bg-card shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-3">
                <div className="rounded-full bg-terracotta/10 p-3">
                  <Users className="h-6 w-6 text-terracotta" />
                </div>
              </div>
              <div className="font-display text-3xl font-bold text-foreground">
                <AnimatedCounter value={communityMetrics.artisans} duration={2000} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {t("home.community.artisans")}
              </div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-card shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-3">
                <div className="rounded-full bg-gold/10 p-3">
                  <Package className="h-6 w-6 text-gold" />
                </div>
              </div>
              <div className="font-display text-3xl font-bold text-foreground">
                <AnimatedCounter value={communityMetrics.products} duration={2000} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {t("home.community.products")}
              </div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-card shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-3">
                <div className="rounded-full bg-terracotta/10 p-3">
                  <HeartIcon className="h-6 w-6 text-terracotta" />
                </div>
              </div>
              <div className="font-display text-3xl font-bold text-foreground">
                ₹<AnimatedCounter value={communityMetrics.donations} duration={2000} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {t("home.community.donations")}
              </div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-card shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-3">
                <div className="rounded-full bg-gold/10 p-3">
                  <Globe className="h-6 w-6 text-gold" />
                </div>
              </div>
              <div className="font-display text-3xl font-bold text-foreground">
                <AnimatedCounter value={communityMetrics.villages} duration={2000} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {t("home.community.villages")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-border/60 bg-secondary/40">
        <div className="container mx-auto grid gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Heart,
              t: "Direct from Artisans",
              d: "Every purchase supports a maker, not a middleman.",
            },
            {
              icon: Award,
              t: "Authentic & Handmade",
              d: "Each piece is unique, signed by the craftsperson.",
            },
            {
              icon: Truck,
              t: "Pan-India Shipping",
              d: "Carefully packaged and delivered across India.",
            },
            {
              icon: Sparkles,
              t: "Heritage Preserved",
              d: "Reviving traditional crafts for new generations.",
            },
          ].map((v) => (
            <div key={v.t} className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary">
                <v.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-foreground">{v.t}</div>
                <div className="text-sm text-muted-foreground">{v.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              {t("home.categories.heading")}
            </h2>
            <p className="mt-2 text-muted-foreground">{t("home.categories.subheading")}</p>
          </div>
          <Link
            to="/shop"
            className="hidden text-sm font-semibold text-primary hover:underline md:block"
          >
            {t("button.viewAll")}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/shop"
              search={{ category: c.slug } as never}
              className="group relative overflow-hidden rounded-2xl shadow-card transition-all hover:shadow-warm"
            >
              <div className="aspect-square bg-muted">
                <img
                  src={c.image_url ?? ""}
                  alt={t(c.name)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-display text-lg font-bold text-white">{t(c.name)}</div>
                <div className="text-xs text-white/80">{t(c.description)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              {t("home.featured.heading")}
            </h2>
            <p className="mt-2 text-muted-foreground">{t("home.featured.subheading")}</p>
          </div>
          <Link
            to="/shop"
            className="hidden text-sm font-semibold text-primary hover:underline md:block"
          >
            {t("button.viewAll")}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Top artisans */}
      <section className="bg-secondary/40 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              {t("home.topArtisans.heading")}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
              {t("home.topArtisans.subheading")}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topArtisans.map((a) => (
              <Link
                to="/artisans"
                key={a.id}
                className="flex items-center gap-4 rounded-2xl bg-card p-5 shadow-card transition-all hover:shadow-warm"
              >
                <img
                  src={a.profile_photo_url ?? ""}
                  alt={a.shop_name}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <div className="font-display text-lg font-semibold">{a.shop_name}</div>
                  <div className="text-xs text-muted-foreground">
                    {a.craft_specialty} · {a.district}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-terracotta">
                    ★ {Number(a.rating).toFixed(1)} · {a.total_sales} sales
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/artisans">{t("home.topArtisans.cta")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
          {t("home.testimonials.heading")}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-2xl bg-card p-6 shadow-card">
              <p className="text-foreground/90">"{t.text}"</p>
              <div className="mt-4 flex items-center gap-3">
                <img src={t.img} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contribute Section */}
      <section className="bg-gradient-to-br from-terracotta/10 to-gold/10 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl rounded-3xl bg-card p-8 shadow-warm md:p-12">
            <div className="flex items-center justify-center gap-3">
              <HandHeart className="h-8 w-8 text-terracotta" />
              <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                {t("home.contribute.heading")}
              </h2>
            </div>
            <p className="mx-auto mt-4 `max-w-xl text-center text-muted-foreground">
              {t("home.contribute.description")}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                variant={selectedAmount === "100" ? "default" : "outline"}
                size="lg"
                className="rounded-full border-terracotta/40 px-6 hover:bg-terracotta/10"
                onClick={() => setSelectedAmount("100")}
              >
                ₹100
              </Button>
              <Button
                variant={selectedAmount === "500" ? "default" : "outline"}
                size="lg"
                className="rounded-full border-terracotta/40 px-6 hover:bg-terracotta/10"
                onClick={() => setSelectedAmount("500")}
              >
                ₹500
              </Button>
              <Button
                variant={selectedAmount === "1000" ? "default" : "outline"}
                size="lg"
                className="rounded-full border-terracotta/40 px-6 hover:bg-terracotta/10"
                onClick={() => setSelectedAmount("1000")}
              >
                ₹1000
              </Button>
              <Button
                variant={selectedAmount === "custom" ? "default" : "outline"}
                size="lg"
                className="rounded-full border-terracotta/40 px-6 hover:bg-terracotta/10"
                onClick={() => setSelectedAmount("custom")}
              >
                {t("home.contribute.amounts").split("•")[3].trim()}
              </Button>
            </div>
            {selectedAmount === "custom" && (
              <div className="mt-4 flex justify-center">
                <Input
                  type="number"
                  placeholder="Enter custom amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-64 text-center"
                  min="1"
                />
              </div>
            )}
            <div className="mt-6 text-center">
              <Dialog open={contributeOpen} onOpenChange={setContributeOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="rounded-full bg-gradient-to-r from-terracotta to-gold px-8 text-base font-semibold text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    {t("home.contribute.button")} <Heart className="ml-2 h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Confirm Your Contribution</DialogTitle>
                    <DialogDescription>
                      You are about to contribute ₹
                      {selectedAmount === "custom" ? customAmount : selectedAmount} to support our
                      artisan community.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-4 py-4">
                    <div className="flex items-center justify-between rounded-lg bg-muted p-4">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="text-2xl font-bold text-terracotta">
                        ₹{selectedAmount === "custom" ? customAmount : selectedAmount}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Your contribution will help artisans access tools, training, and fair markets.
                    </p>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <Button variant="outline" onClick={() => setContributeOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={handleContribute}
                      disabled={
                        isContributing ||
                        (selectedAmount === "custom" &&
                          (!customAmount || Number(customAmount) <= 0))
                      }
                      className="bg-gradient-to-r from-terracotta to-gold text-white"
                    >
                      {isContributing ? "Processing..." : "Confirm Contribution"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="container mx-auto px-4 pb-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-warm p-10 text-center text-primary-foreground shadow-warm md:p-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t("home.cta.heading")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
            {t("home.cta.description")}
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-6 rounded-full">
            <Link to="/dashboard">{t("home.cta.button")}</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
