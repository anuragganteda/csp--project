import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact KalaKart" },
      {
        name: "description",
        content:
          "Get in touch with the KalaKart team — questions, partnerships, or artisan onboarding.",
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(10).max(2000),
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const form = e.currentTarget;
      schema.parse(Object.fromEntries(new FormData(form)));
      setSending(true);
      await new Promise((r) => setTimeout(r, 600));
      toast.success("Thanks! We'll get back to you within 2 business days.");
      form.reset();
    } catch (err) {
      const msg = err instanceof z.ZodError ? err.issues[0].message : "Something went wrong";
      toast.error(msg);
    } finally {
      setSending(false);
    }
  };

  return (
    <SiteLayout>
      <div className="container mx-auto grid max-w-5xl gap-12 px-4 py-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold">Let's talk</h1>
          <p className="mt-3 text-muted-foreground">
            Questions about an order, an artisan, or partnerships? We'd love to hear from you.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary" /> hello@kalakart.in
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary" /> Vijayawada, Andhra Pradesh
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="rounded-2xl bg-card p-6 shadow-card">
          <h2 className="font-display text-xl font-bold">Send us a message</h2>
          <div className="mt-4 space-y-3">
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Your name</span>
              <input
                name="name"
                required
                minLength={2}
                maxLength={100}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Email</span>
              <input
                name="email"
                type="email"
                required
                maxLength={255}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                minLength={10}
                maxLength={2000}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </label>
          </div>
          <Button type="submit" disabled={sending} className="mt-4 w-full rounded-full">
            {sending ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </SiteLayout>
  );
}
