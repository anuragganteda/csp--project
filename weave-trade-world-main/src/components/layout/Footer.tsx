import { Link } from "@tanstack/react-router";
import { Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { useLocale } from "@/lib/locale";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-bold">
            <span className="text-terracotta">Kala</span>
            <span className="text-brown">Kart</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{t("footer.intro")}</p>
          <div className="mt-4 flex gap-3">
            <a
              href="#"
              className="rounded-full bg-background p-2 text-muted-foreground hover:text-primary"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="rounded-full bg-background p-2 text-muted-foreground hover:text-primary"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="rounded-full bg-background p-2 text-muted-foreground hover:text-primary"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@kalakart.in"
              className="rounded-full bg-background p-2 text-muted-foreground hover:text-primary"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            {t("footer.shopHeading")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/shop" className="hover:text-primary">
                {t("footer.shopAllProducts")}
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                search={{ category: "pottery" } as never}
                className="hover:text-primary"
              >
                {t("footer.shopPottery")}
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                search={{ category: "handloom" } as never}
                className="hover:text-primary"
              >
                {t("footer.shopHandloom")}
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                search={{ category: "jewelry" } as never}
                className="hover:text-primary"
              >
                {t("footer.shopJewelry")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            {t("footer.companyHeading")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="hover:text-primary">
                {t("footer.companyAboutUs")}
              </Link>
            </li>
            <li>
              <Link to="/artisans" className="hover:text-primary">
                {t("footer.companyArtisans")}
              </Link>
            </li>
            <li>
              <Link to="/locations" className="hover:text-primary">
                {t("footer.companyCraftLocations")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                {t("footer.companyContact")}
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-primary">
                {t("footer.companyFAQ")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            {t("footer.stayInTouchHeading")}
          </h4>
          <p className="mt-4 text-sm text-muted-foreground">{t("footer.stayInTouchText")}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              (e.target as HTMLFormElement).reset();
              alert("Thanks for subscribing!");
            }}
            className="mt-3 flex gap-2"
          >
            <input
              required
              type="email"
              placeholder={t("footer.emailPlaceholder")}
              className="w-full rounded-full border border-input bg-background px-4 py-2 text-sm outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {t("button.join")}
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} KalaKart. Handmade with care in India.
      </div>
    </footer>
  );
}
