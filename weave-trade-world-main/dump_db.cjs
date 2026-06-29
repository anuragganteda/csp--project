const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const SUPABASE_URL = "https://xvhfpntsiufkbxjzniyf.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2aGZwbnRzaXVma2J4anpuaXlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1MzUyMDUsImV4cCI6MjA5NzExMTIwNX0.DaM0nEncmkFYU3V_HlIOiecqyo5Yot4LVkZwCFlUxq4";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function run() {
  const { data: categories, error: err1 } = await supabase
    .from("categories")
    .select("*")
    .order("display_order");
  const { data: products, error: err2 } = await supabase.from("products").select("*");
  const { data: artisans, error: err3 } = await supabase.from("artisans").select("*");

  if (err1 || err2 || err3) {
    console.error(err1, err2, err3);
    return;
  }

  const dump = {
    categories,
    products: products.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      category_id: p.category_id,
    })),
    artisans: artisans.map((a) => ({
      id: a.id,
      shop_name: a.shop_name,
      craft_specialty: a.craft_specialty,
      district: a.district,
    })),
  };

  fs.writeFileSync(path.join(__dirname, "db_dump.json"), JSON.stringify(dump, null, 2));
  console.log(
    `Dumped ${categories.length} categories, ${products.length} products, ${artisans.length} artisans.`,
  );
}

run();
