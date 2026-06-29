import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Chatbox } from "@/components/ui/chatbox";
import { WelcomePopup } from "@/components/ui/welcome-popup";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbox />
      <WelcomePopup />
    </div>
  );
}
