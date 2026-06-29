import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In or Join — KalaKart" },
      {
        name: "description",
        content:
          "Sign in to your KalaKart account or create one to start shopping handmade crafts.",
      },
    ],
  }),
  component: AuthPage,
});

const signUpSchema = z.object({
  full_name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email().max(255),
  mobile: z.string().trim().min(10).max(15),
  password: z.string().min(8, "At least 8 characters").max(72),
});

const signInSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    try {
      if (mode === "signup") {
        const parsed = signUpSchema.parse({
          full_name: fd.get("full_name"),
          email: fd.get("email"),
          mobile: fd.get("mobile"),
          password: fd.get("password"),
        });
        const { error } = await supabase.auth.signUp({
          email: parsed.email,
          password: parsed.password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { full_name: parsed.full_name, mobile: parsed.mobile },
          },
        });
        if (error) throw error;
        toast.success("Welcome to KalaKart!");
        navigate({ to: "/" });
      } else {
        const parsed = signInSchema.parse({ email: fd.get("email"), password: fd.get("password") });
        const { error } = await supabase.auth.signInWithPassword(parsed);
        if (error) throw error;
        toast.success("Welcome back!");
        navigate({ to: "/" });
      }
    } catch (err) {
      const msg =
        err instanceof z.ZodError
          ? err.issues[0].message
          : err instanceof Error
            ? err.message
            : "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout>
      <div className="container mx-auto grid min-h-[80vh] max-w-5xl items-center gap-12 px-4 py-12 md:grid-cols-2">
        <div className="hidden md:block">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            <Sparkles className="h-3 w-3" /> Welcome
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
            Join a community that
            <br />
            <span className="text-gradient-warm">celebrates the maker.</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Shop authentic handmade crafts, or open your own artisan shop to reach customers across
            India.
          </p>
          <div className="mt-8 overflow-hidden rounded-3xl shadow-warm">
            <img
              src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800"
              alt=""
              className="h-64 w-full object-cover"
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-md rounded-3xl bg-card p-8 shadow-card">
          <div className="mb-6 flex rounded-full bg-muted p-1 text-sm">
            <button
              onClick={() => setMode("signin")}
              className={`flex-1 rounded-full py-2 font-semibold ${mode === "signin" ? "bg-background shadow" : "text-muted-foreground"}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`flex-1 rounded-full py-2 font-semibold ${mode === "signup" ? "bg-background shadow" : "text-muted-foreground"}`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <Field name="full_name" label="Full Name" placeholder="Lakshmi Devi" />
                <Field name="mobile" label="Mobile" placeholder="+91 98765 43210" />
              </>
            )}
            <Field name="email" type="email" label="Email" placeholder="you@example.com" />
            <Field
              name="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              minLength={mode === "signup" ? 8 : undefined}
            />
            <Button type="submit" disabled={loading} className="w-full rounded-full" size="lg">
              {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            By continuing you agree to our craft community guidelines.
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  minLength,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  minLength?: number;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        minLength={minLength}
        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
