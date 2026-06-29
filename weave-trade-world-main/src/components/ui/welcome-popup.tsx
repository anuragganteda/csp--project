import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "./button";
import { useLocale } from "@/lib/locale";

export function WelcomePopup() {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [greeting, setGreeting] = useState({ emoji: "", text: "" });

  useEffect(() => {
    // Check if popup was already shown in this session
    const hasSeenPopup = sessionStorage.getItem("welcomePopupSeen");
    if (hasSeenPopup) {
      return;
    }

    // Determine time-based greeting
    const hour = new Date().getHours();
    let greetingData = { emoji: "", text: "" };

    if (hour >= 5 && hour < 12) {
      greetingData = { emoji: "🌞", text: t("welcome.morning") };
    } else if (hour >= 12 && hour < 17) {
      greetingData = { emoji: "☀️", text: t("welcome.afternoon") };
    } else if (hour >= 17 && hour < 21) {
      greetingData = { emoji: "🌅", text: t("welcome.evening") };
    } else {
      greetingData = { emoji: "🌙", text: t("welcome.night") };
    }

    setGreeting(greetingData);
    setIsOpen(true);

    // Auto-close after 1 minute
    const timer = setTimeout(() => {
      handleClose();
    }, 60000);

    return () => clearTimeout(timer);
  }, [t]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("welcomePopupSeen", "true");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative mx-4 max-w-md rounded-3xl bg-card p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full bg-muted p-2 text-muted-foreground hover:bg-muted/80 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center text-center">
          {/* Artisan-themed illustration */}
          <div className="mb-4 text-6xl animate-bounce">🎨</div>

          <div className="mb-2 text-4xl">{greeting.emoji}</div>
          <h2 className="mb-3 font-display text-2xl font-bold text-foreground">{greeting.text}</h2>
          <p className="mb-6 text-muted-foreground">{t("welcome.message")}</p>

          <Button
            onClick={handleClose}
            className="w-full rounded-full bg-gradient-to-r from-terracotta to-gold text-white shadow-lg hover:shadow-xl transition-all"
          >
            {t("welcome.button")}
          </Button>
        </div>
      </div>
    </div>
  );
}
