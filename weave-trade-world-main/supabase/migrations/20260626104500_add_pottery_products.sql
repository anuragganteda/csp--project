-- Add pottery category
INSERT INTO public.categories (slug, name, description, image_url, display_order)
VALUES (
  'pottery',
  'Pottery',
  'Handcrafted clay pottery including vases, pots, and decorative items made using traditional techniques',
  'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=600',
  5
)
ON CONFLICT (slug) DO NOTHING;

-- Add pottery artisan (demo artisan)
INSERT INTO public.artisans (id, auth_user_id, shop_name, bio, craft_specialty, address, district, state, profile_photo_url, cover_image_url, rating, total_sales)
VALUES (
  gen_random_uuid(),
  NULL,
  'Rajesh Kumar Clay Works',
  'Third-generation potter from Rajasthan specializing in traditional blue pottery and terracotta ware',
  'Blue Pottery, Terracotta',
  'Near City Palace, Jaipur',
  'Jaipur',
  'Rajasthan',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800',
  4.8,
  156
)
ON CONFLICT DO NOTHING;

-- Get the pottery category and artisan IDs
DO $$
DECLARE
  pottery_category_id UUID;
  pottery_artisan_id UUID;
BEGIN
  SELECT id INTO pottery_category_id FROM public.categories WHERE slug = 'pottery' LIMIT 1;
  SELECT id INTO pottery_artisan_id FROM public.artisans WHERE shop_name = 'Rajesh Kumar Clay Works' LIMIT 1;
  
  -- Insert pottery products
  INSERT INTO public.products (artisan_id, category_id, name, description, price, discount_price, stock, images, rating, review_count, is_active)
  VALUES
    (
      pottery_artisan_id,
      pottery_category_id,
      'Blue Pottery Vase - Floral Pattern',
      'Exquisite hand-painted blue pottery vase featuring traditional floral motifs. Each piece is handcrafted using the centuries-old Jaipur blue pottery technique with natural pigments and glazed to perfection. Perfect for home decor or as a gift.',
      1250.00,
      NULL,
      15,
      ARRAY['https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=600', 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600'],
      4.9,
      23,
      true
    ),
    (
      pottery_artisan_id,
      pottery_category_id,
      'Terracotta Water Pot - Traditional Design',
      'Classic terracotta water pot (matka) with traditional geometric patterns. Naturally cools water and adds an earthy aesthetic to your home. Hand-thrown on a traditional wheel and sun-dried before firing. Each pot is unique.',
      450.00,
      380.00,
      30,
      ARRAY['https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=600', 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600'],
      4.7,
      45,
      true
    ),
    (
      pottery_artisan_id,
      pottery_category_id,
      'Decorative Clay Diya Set - Pack of 6',
      'Beautiful handcrafted clay diyas (oil lamps) perfect for festivals and home decoration. Each diya is hand-molded and decorated with colorful patterns using natural dyes. Ideal for Diwali, weddings, or daily puja.',
      350.00,
      NULL,
      50,
      ARRAY['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600', 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600'],
      4.8,
      67,
      true
    );
END $$;
