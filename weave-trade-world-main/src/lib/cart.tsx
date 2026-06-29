import { createContext, useContext, useEffect, useState, type ReactNode, useCallback } from "react";
import { sb } from "@/lib/db";
import { useAuth } from "./auth";
import type { CartItem } from "./types";
import { toast } from "sonner";

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  loading: boolean;
  addItem: (productId: string, qty?: number) => Promise<void>;
  updateQty: (itemId: string, qty: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clear: () => Promise<void>;
  refresh: () => Promise<void>;
};

const Ctx = createContext<CartCtx>({} as CartCtx);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    const { data, error } = await sb
      .from("cart_items")
      .select("*, products(*)")
      .eq("user_id", user.id);
    if (!error) setItems((data as CartItem[]) ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const updateQty = async (itemId: string, qty: number) => {
    if (qty <= 0) return removeItem(itemId);
    const { error } = await sb.from("cart_items").update({ quantity: qty }).eq("id", itemId);
    if (error) {
      toast.error(error.message);
      return;
    }
    await refresh();
  };

  const removeItem = async (itemId: string) => {
    const { error } = await sb.from("cart_items").delete().eq("id", itemId);
    if (error) {
      toast.error(error.message);
      return;
    }
    await refresh();
  };

  const addItem = async (productId: string, qty = 1) => {
    if (!user) {
      toast.error("Please sign in to add items to your cart");
      return;
    }
    const existing = items.find((i) => i.product_id === productId);
    if (existing) {
      await updateQty(existing.id, existing.quantity + qty);
      return;
    }
    const { error } = await sb
      .from("cart_items")
      .insert({ user_id: user.id, product_id: productId, quantity: qty });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Added to cart");
    await refresh();
  };

  const clear = async () => {
    if (!user) return;
    await sb.from("cart_items").delete().eq("user_id", user.id);
    setItems([]);
  };

  const count = items.reduce((a, b) => a + b.quantity, 0);
  const subtotal = items.reduce((a, b) => {
    const p = b.products;
    const price = p ? Number(p.discount_price ?? p.price) : 0;
    return a + price * b.quantity;
  }, 0);

  return (
    <Ctx.Provider
      value={{ items, count, subtotal, loading, addItem, updateQty, removeItem, clear, refresh }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => useContext(Ctx);
