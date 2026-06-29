import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { sb } from "@/lib/db";

interface DbProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  discount_price: number | null;
  rating: number;
  categories: {
    id: string;
    name: string;
    slug: string;
  } | null;
  artisans: {
    id: string;
    shop_name: string;
    district: string;
    state: string;
    craft_specialty: string | null;
  } | null;
}

interface ScoredProduct {
  product: DbProduct;
  score: number;
}

const schema = z.object({ message: z.string().min(1) });

export const getChatResponse = createServerFn({ method: "POST" })
  .inputValidator(schema)
  .handler(async ({ data }) => {
    const apiKey = process.env.OPENAI_API_KEY;
    const isPlaceholderKey =
      !apiKey || apiKey === "sk-..." || apiKey.trim() === "" || !apiKey.startsWith("sk-");

    const getLocalRecommendations = async (userQuery: string) => {
      try {
        const { data: productsData } = await sb
          .from("products")
          .select(
            "*, categories(id, name, slug), artisans(id, shop_name, district, state, craft_specialty)",
          )
          .eq("is_active", true);

        if (!productsData || productsData.length === 0) {
          return "I couldn't find any products in our database right now. Please explore our shop page to see what's available!";
        }

        const products = productsData as unknown as DbProduct[];
        const queryLower = userQuery.toLowerCase();

        let maxPrice: number | null = null;
        const underMatch =
          queryLower.match(/(?:under|below|less than|budget of|rs\.?|₹)\s*(\d+)/i) ||
          queryLower.match(/(\d+)\s*(?:rs|rupees|inr|or less)/i);
        if (underMatch) {
          maxPrice = parseInt(underMatch[1], 10);
        }

        const stopWords = new Set([
          "a",
          "an",
          "the",
          "and",
          "or",
          "but",
          "in",
          "on",
          "at",
          "for",
          "with",
          "about",
          "show",
          "me",
          "find",
          "search",
          "looking",
          "buy",
          "please",
          "can",
          "you",
          "recommend",
          "price",
          "rupees",
          "rs",
          "inr",
          "is",
          "of",
          "to",
          "any",
        ]);
        const tokens = queryLower
          .replace(/[.,/#!$%^&*;:{}=\-_`~()?]/g, "")
          .split(/\s+/)
          .filter((t) => t.length > 1 && !stopWords.has(t));

        const scoredProducts = products
          .map((p) => {
            let score = 0;
            const nameLower = (p.name || "").toLowerCase();
            const descLower = (p.description || "").toLowerCase();
            const catNameLower = (p.categories?.name || "").toLowerCase();
            const catSlugLower = (p.categories?.slug || "").toLowerCase();
            const artisanShopLower = (p.artisans?.shop_name || "").toLowerCase();
            const artisanSpecialtyLower = (p.artisans?.craft_specialty || "").toLowerCase();
            const artisanDistrictLower = (p.artisans?.district || "").toLowerCase();
            const artisanStateLower = (p.artisans?.state || "").toLowerCase();

            const pPrice = Number(p.discount_price ?? p.price);
            if (maxPrice !== null && pPrice > maxPrice) {
              return { product: p, score: -1 };
            }

            if (tokens.length > 0) {
              tokens.forEach((token) => {
                if (nameLower.includes(token)) score += 15;
                if (catNameLower.includes(token) || catSlugLower.includes(token)) score += 10;
                if (artisanShopLower.includes(token)) score += 8;
                if (
                  artisanSpecialtyLower.includes(token) ||
                  artisanDistrictLower.includes(token) ||
                  artisanStateLower.includes(token)
                )
                  score += 5;
                if (descLower.includes(token)) score += 3;
              });
            } else {
              score = 1;
            }

            score += (p.rating || 0) * 0.5;
            return { product: p, score };
          })
          .filter((item): item is ScoredProduct => item.score > 0)
          .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating);

        if (scoredProducts.length > 0) {
          const topItems = scoredProducts.slice(0, 3);
          let replyText = `Based on your interest, here are some authentic, handcrafted suggestions from our store${maxPrice ? ` under ₹${maxPrice}` : ""}:\n\n`;

          topItems.forEach((item, idx) => {
            const p = item.product;
            const finalPrice = Number(p.discount_price ?? p.price);
            const hasDiscount =
              p.discount_price != null && Number(p.discount_price) < Number(p.price);

            replyText += `${idx + 1}. **[${p.name}](/product/${p.id})**\n`;
            replyText += `   • **Price:** ₹${finalPrice}${hasDiscount ? ` *(Discounted from ₹${p.price})*` : ""}\n`;
            if (p.artisans) {
              replyText += `   • **Artisan:** ${p.artisans.shop_name} from ${p.artisans.district}, ${p.artisans.state}\n`;
            }
            if (p.categories) {
              replyText += `   • **Category:** ${p.categories.name}\n`;
            }
            replyText += `   • *"${p.description.substring(0, 120)}..."*\n\n`;
          });

          replyText += `You can click on the product names to view their full details and add them to your cart! Is there anything specific you would like to know about these items?`;
          return replyText;
        }

        const categoryMatches = products.reduce<Array<{ id: string; name: string; slug: string }>>(
          (acc, p) => {
            if (p.categories && !acc.find((c) => c.slug === p.categories?.slug)) {
              acc.push(p.categories);
            }
            return acc;
          },
          [],
        );

        const matchedCategory = categoryMatches.find(
          (c) => queryLower.includes(c.slug) || queryLower.includes(c.name.toLowerCase()),
        );

        if (matchedCategory) {
          return `I see you are interested in our **${matchedCategory.name}** collection! We have a gorgeous range of products in this category. You can browse them here: [Shop ${matchedCategory.name}](/shop?category=${matchedCategory.slug}).\n\nIs there a particular style, price range, or artisan you are looking for?`;
        }

        return `I couldn't find any direct matches for your query, but KalaKart has a wonderful selection of authentic, handmade Indian crafts! Here are some of our popular categories you can explore:

🏺 **[Pottery & Clay Crafts](/shop?category=pottery)**
🧵 **[Handloom & Textiles](/shop?category=handloom)**
🎨 **[Folk & Tribal Paintings](/shop?category=paintings)**
🎁 **[Handcrafted Jewelry](/shop?category=jewelry)**
🪵 **[Wooden & Bamboo Crafts](/shop?category=wooden-crafts)**

What type of craft would you like to discover today?`;
      } catch (err) {
        console.error("Local recommendation error:", err);
        return "I ran into a small issue querying our product list. What would you like to search for?";
      }
    };

    if (isPlaceholderKey) {
      const reply = await getLocalRecommendations(data.message);
      return { reply };
    }

    try {
      const { data: productsData } = await sb
        .from("products")
        .select("*, categories(name, slug), artisans(shop_name, district, state)")
        .eq("is_active", true)
        .order("rating", { ascending: false })
        .limit(25);

      const products = (productsData || []) as unknown as DbProduct[];
      const productsContext = products
        .map(
          (p) =>
            `- ${p.name} (ID: ${p.id}, Price: ₹${p.discount_price ?? p.price}): ${p.description.substring(0, 100)}... Category: ${p.categories?.name || "N/A"}, Artisan: ${p.artisans?.shop_name || "N/A"} from ${p.artisans?.district || "N/A"}, ${p.artisans?.state || "N/A"}`,
        )
        .join("\n");

      const systemPrompt = `You are a helpful AI assistant for KalaKart, an artisan marketplace.
Available products:
${productsContext || "No products available."}

- Be warm, welcoming, and highlight the beauty of traditional Indian crafts.
- Recommend specific products when relevant using [Product Name](/product/PRODUCT_ID_HERE).
- Mention the artisan's name and location.
- Keep responses concise and formatted with bullet points.`;

      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: data.message },
          ],
        }),
      });

      if (!resp.ok) throw new Error("OpenAI API error");
      const body = await resp.json();
      return {
        reply: body?.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response.",
      };
    } catch (e) {
      console.warn("OpenAI API failed, falling back.", e);
      const reply = await getLocalRecommendations(data.message);
      return { reply };
    }
  });
