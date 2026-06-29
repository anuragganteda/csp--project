
-- Decouple artisans.id from auth.users so we can seed demo artisans.
ALTER TABLE public.products DROP CONSTRAINT products_artisan_id_fkey;
ALTER TABLE public.order_items DROP CONSTRAINT order_items_artisan_id_fkey;
ALTER TABLE public.artisans DROP CONSTRAINT artisans_id_fkey;

ALTER TABLE public.artisans ADD COLUMN auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.artisans ALTER COLUMN id SET DEFAULT gen_random_uuid();

ALTER TABLE public.products
  ADD CONSTRAINT products_artisan_id_fkey FOREIGN KEY (artisan_id) REFERENCES public.artisans(id) ON DELETE CASCADE;
ALTER TABLE public.order_items
  ADD CONSTRAINT order_items_artisan_id_fkey FOREIGN KEY (artisan_id) REFERENCES public.artisans(id) ON DELETE SET NULL;

-- Rewrite artisan policies to use auth_user_id
DROP POLICY "Artisans insert own" ON public.artisans;
DROP POLICY "Artisans update own" ON public.artisans;
CREATE POLICY "Artisans insert own" ON public.artisans FOR INSERT WITH CHECK (auth.uid() = auth_user_id);
CREATE POLICY "Artisans update own" ON public.artisans FOR UPDATE USING (auth.uid() = auth_user_id) WITH CHECK (auth.uid() = auth_user_id);

-- Rewrite product policy: artisan owns through auth_user_id
DROP POLICY "Artisans manage own products" ON public.products;
CREATE POLICY "Artisans manage own products" ON public.products FOR ALL
  USING (EXISTS (SELECT 1 FROM public.artisans a WHERE a.id = artisan_id AND a.auth_user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.artisans a WHERE a.id = artisan_id AND a.auth_user_id = auth.uid()));

-- Tighten has_role: revoke from anon (no need); keep for authenticated since policies invoke it.
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;
