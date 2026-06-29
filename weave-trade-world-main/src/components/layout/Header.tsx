import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingCart, User, Search, Menu, X, LogOut, Store, Package, Users } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/locale";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { user, isArtisan, signOut } = useAuth();
  const { count } = useCart();
  const { locale, setLocale, t, supportedLocales, localeDisplayNames } = useLocale();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/shop", search: { q: q || undefined } as never });
    setMobileOpen(false);
  };

  const startVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // eslint-disable-next-line no-alert
      alert("Speech recognition not supported in this browser");
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.onresult = (ev: any) => {
      const text = ev.results?.[0]?.[0]?.transcript;
      if (text) {
        setQ(text);
        navigate({ to: "/shop", search: { q: text || undefined } as never });
        setMobileOpen(false);
      }
    };
    rec.onerror = () => {};
    rec.start();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold">
          <span className="text-terracotta">Kala</span>
          <span className="text-brown">Kart</span>
        </Link>

        <nav className="ml-6 hidden items-center gap-6 text-sm font-medium md:flex">
          <Link to="/shop" className="text-foreground/80 transition-colors hover:text-primary">
            {t("nav.shop")}
          </Link>
          <Link to="/artisans" className="text-foreground/80 transition-colors hover:text-primary">
            {t("nav.artisans")}
          </Link>
          <Link
            to="/explore-regions"
            className="text-foreground/80 transition-colors hover:text-primary"
          >
            🌍 {t("nav.exploreRegions")}
          </Link>
          <Link
            to="/material-exchange"
            className="text-foreground/80 transition-colors hover:text-primary"
          >
            ♻️ {t("nav.materialExchange")}
          </Link>
          <Link to="/locations" className="text-foreground/80 transition-colors hover:text-primary">
            {t("nav.locations")}
          </Link>
          <Link to="/about" className="text-foreground/80 transition-colors hover:text-primary">
            {t("nav.about")}
          </Link>
          <Link to="/contact" className="text-foreground/80 transition-colors hover:text-primary">
            {t("nav.contact")}
          </Link>
        </nav>

        <form onSubmit={handleSearch} className="ml-auto hidden flex-1 max-w-md md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="search"
              placeholder={t("search.placeholder")}
              className="w-full rounded-full border border-input bg-background py-2 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <button
            onClick={startVoiceSearch}
            className="rounded-full p-2 hover:bg-muted hidden md:inline-flex"
            title={t("button.voiceSearch")}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 1v11" />
              <path d="M19 11a7 7 0 0 1-14 0" />
            </svg>
          </button>
          <Link to="/cart" className="relative rounded-full p-2 hover:bg-muted">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                {localeDisplayNames[locale]}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {supportedLocales.map((nextLocale) => (
                <DropdownMenuItem key={nextLocale} onClick={() => setLocale(nextLocale)}>
                  {localeDisplayNames[nextLocale]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate({ to: "/orders" })}>
                  <Package className="mr-2 h-4 w-4" /> {t("orders.title")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/artisan-orders" })}>
                  <Users className="mr-2 h-4 w-4" /> Artisan Orders
                </DropdownMenuItem>
                {isArtisan ? (
                  <DropdownMenuItem onClick={() => navigate({ to: "/dashboard" })}>
                    <Store className="mr-2 h-4 w-4" /> {t("nav.artisanDashboard")}
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={() => navigate({ to: "/dashboard" })}>
                    <Store className="mr-2 h-4 w-4" /> {t("nav.becomeSeller")}
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    void signOut().then(() => navigate({ to: "/" }));
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" /> {t("button.signOut")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="default" size="sm" className="hidden md:inline-flex">
              <Link to="/auth">{t("button.signIn")}</Link>
            </Button>
          )}

          <button
            className="rounded-full p-2 hover:bg-muted md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container mx-auto space-y-3 px-4 py-4">
            <form onSubmit={handleSearch}>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                type="search"
                placeholder={t("search.mobilePlaceholder")}
                className="w-full rounded-full border border-input bg-background px-4 py-2 text-sm"
              />
            </form>
            <nav className="flex flex-col gap-1 text-sm font-medium">
              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                {t("nav.shop")}
              </Link>
              <Link
                to="/artisans"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                {t("nav.artisans")}
              </Link>
              <Link
                to="/material-exchange"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                ♻️ {t("nav.materialExchange")}
              </Link>
              <Link
                to="/locations"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                {t("nav.locations")}
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                {t("nav.about")}
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                {t("nav.contact")}
              </Link>
              <Link
                to="/faq"
                onClick={() => setMobileOpen(false)}
                className="rounded p-2 hover:bg-muted"
              >
                {t("nav.faq")}
              </Link>
              {!user && (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="rounded p-2 font-semibold text-primary hover:bg-muted"
                >
                  {t("button.signIn")}
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
