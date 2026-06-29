import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Heart, Sparkles, Users } from "lucide-react";
import { useLocale } from "@/lib/locale";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KalaKart — Our Mission" },
      {
        name: "description",
        content:
          "KalaKart empowers India's rural artisans by connecting them directly with conscious customers around the world.",
      },
      { property: "og:title", content: "About KalaKart" },
      { property: "og:description", content: "Empowering artisans, preserving heritage." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLocale();

  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-16">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-display text-4xl font-bold md:text-5xl">{t("about.title")}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{t("about.subtitle")}</p>
        </div>
      </section>

      <section className="container mx-auto max-w-3xl space-y-6 px-4 py-12 text-foreground/85 leading-relaxed">
        <p>{t("about.p1")}</p>
        <p>{t("about.p2")}</p>
        <p>{t("about.p3")}</p>
      </section>

      <section className="container mx-auto grid max-w-4xl gap-6 px-4 pb-16 md:grid-cols-3">
        {[
          {
            icon: Heart,
            t: t("about.point.fairEarnings.title"),
            d: t("about.point.fairEarnings.description"),
          },
          {
            icon: Users,
            t: t("about.point.communityFirst.title"),
            d: t("about.point.communityFirst.description"),
          },
          {
            icon: Sparkles,
            t: t("about.point.authenticOnly.title"),
            d: t("about.point.authenticOnly.description"),
          },
        ].map((v) => (
          <div key={v.t} className="rounded-2xl bg-card p-6 shadow-card">
            <div className="rounded-full bg-primary/10 p-2 w-fit text-primary">
              <v.icon className="h-5 w-5" />
            </div>
            <div className="mt-3 font-display text-lg font-bold">{v.t}</div>
            <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </section>
    </SiteLayout>
  );
}
