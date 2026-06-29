import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { useLocale } from "@/lib/locale";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Leaf,
  Plus,
  Search,
  MapPin,
  Phone,
  Mail,
  User,
  Check,
  Calendar,
  X,
  Copy,
  Info,
  DollarSign,
  Upload,
  Star,
  ArrowUpDown,
  Filter,
  Image as ImageIcon,
} from "lucide-react";

export const Route = createFileRoute("/material-exchange")({
  head: () => ({
    meta: [
      { title: "KalaKart — Leftover Material Exchange" },
      {
        name: "description",
        content:
          "Artisan material exchange marketplace. Share, buy, and trade leftover crafting materials like clay, silk threads, wood, and brass.",
      },
    ],
  }),
  component: MaterialExchangePage,
});

interface MaterialItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  quantity: string;
  artisanName: string;
  shopName: string;
  district: string;
  state: string;
  contact: string;
  image: string;
  createdAt: string;
  isClaimed?: boolean;
  condition?: "Excellent" | "Good" | "Fair";
  views?: number;
}

const LOCAL_STORAGE_KEY = "kalakart_leftover_materials";

const INITIAL_MOCK_MATERIALS: MaterialItem[] = [
  {
    id: "1",
    name: "Red Terracotta Clay",
    category: "Pottery",
    description:
      "Superfine natural red clay, processed and ready for throwing. Leftover from a large garden pot order. Ideal for pottery wheel practice or brick sculpting.",
    price: 0,
    quantity: "15 kg",
    artisanName: "Ramesh Kumhar",
    shopName: "Clay Craft Studio",
    district: "Chittoor",
    state: "Andhra Pradesh",
    contact: "ramesh.clay@example.com / +91 98480 22310",
    image: "https://images.unsplash.com/photo-1576016770956-debb63d900bb?w=600",
    createdAt: "2026-06-25",
    condition: "Excellent",
    views: 12,
  },
  {
    id: "2",
    name: "Pochampally Silk Warp Threads",
    category: "Textiles",
    description:
      "Authentic double-ikat dyed mulberry silk threads. Vibrant crimson red and gold yellow leftover warp ends. Very strong and premium quality.",
    price: 650,
    quantity: "3 Bundles",
    artisanName: "Saraswathi Devang",
    shopName: "Pochampally Handloom Weaves",
    district: "Yadadri Bhuvanagiri",
    state: "Telangana",
    contact: "saraswathi.weaves@example.com / +91 94405 66721",
    image: "https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=600",
    createdAt: "2026-06-26",
    condition: "Excellent",
    views: 24,
  },
  {
    id: "3",
    name: "Organic Indigo Dye Powder",
    category: "General",
    description:
      "100% natural indigo dye powder, locally extracted from Indigofera tinctoria plants. Leftover from block printing batch. Safe and chemical-free.",
    price: 400,
    quantity: "500 grams",
    artisanName: "Narayana Murthy",
    shopName: "Natural Colors & Dyes",
    district: "Krishna",
    state: "Andhra Pradesh",
    contact: "narayana.dyes@example.com / +91 99088 11234",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
    createdAt: "2026-06-27",
    condition: "Good",
    views: 18,
  },
  {
    id: "4",
    name: "Teak Wood Block Offcuts",
    category: "Woodwork",
    description:
      "Seasoned teak wood blocks in various small rectangular shapes. Excellent for printing block carvings, custom handles, or small woodcarving figurines.",
    price: 0,
    quantity: "8 kg",
    artisanName: "Murugan Chari",
    shopName: "Sri Rama Wood Carvings",
    district: "Guntur",
    state: "Andhra Pradesh",
    contact: "murugan.carving@example.com / +91 98660 55432",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600",
    createdAt: "2026-06-24",
    condition: "Good",
    views: 8,
  },
  {
    id: "5",
    name: "Natural Cotton Weft Yarn",
    category: "Textiles",
    description:
      "Unbleached organic cotton weft yarn, 20s count. Strong warp/weft quality leftover from handwoven dhurrie weaving.",
    price: 300,
    quantity: "2.5 kg",
    artisanName: "Kalyani Apparao",
    shopName: "Prakasam Dhurrie Weavers",
    district: "Prakasam",
    state: "Andhra Pradesh",
    contact: "kalyani.weaves@example.com / +91 95500 88776",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=600",
    createdAt: "2026-06-28",
    condition: "Excellent",
    views: 15,
  },
  {
    id: "6",
    name: "Engraving Brass Sheet Offcuts",
    category: "Metalwork",
    description:
      "Remnants of 0.8mm solid brass sheets. Great for metal jewelry, small plate engravings, inlays, or handicraft attachments.",
    price: 1200,
    quantity: "2.2 kg",
    artisanName: "Venkatesh Achary",
    shopName: "Pembarthi Brass Craft Center",
    district: "Jangaon",
    state: "Telangana",
    contact: "venkatesh.brass@example.com / +91 97011 22334",
    image: "https://images.unsplash.com/photo-1601662528567-526cd06f6582?w=600",
    createdAt: "2026-06-23",
    condition: "Fair",
    views: 6,
  },
];

const CATEGORY_IMAGES: Record<string, string> = {
  Textiles: "https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=600",
  Pottery: "https://images.unsplash.com/photo-1576016770956-debb63d900bb?w=600",
  Woodwork: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600",
  Metalwork: "https://images.unsplash.com/photo-1601662528567-526cd06f6582?w=600",
  General: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
};

function MaterialExchangePage() {
  const { t } = useLocale();
  const { user, isArtisan } = useAuth();

  const [items, setItems] = useState<MaterialItem[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All"); // All, Free, Paid
  const [sortBy, setSortBy] = useState("newest"); // newest, price-low, price-high, popular
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [showFilters, setShowFilters] = useState(false);

  // Modals
  const [listModalOpen, setListModalOpen] = useState(false);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MaterialItem | null>(null);

  // Form State
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Textiles");
  const [formDescription, setFormDescription] = useState("");
  const [formType, setFormType] = useState("Free"); // Free, Paid
  const [formPrice, setFormPrice] = useState("");
  const [formQuantity, setFormQuantity] = useState("");
  const [formArtisanName, setFormArtisanName] = useState("");
  const [formShopName, setFormShopName] = useState("");
  const [formDistrict, setFormDistrict] = useState("");
  const [formState, setFormState] = useState("");
  const [formContact, setFormContact] = useState("");
  const [formCondition, setFormCondition] = useState<"Excellent" | "Good" | "Fair">("Good");
  const [formImage, setFormImage] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  // Load items from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        setItems(INITIAL_MOCK_MATERIALS);
      }
    } else {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_MOCK_MATERIALS));
      setItems(INITIAL_MOCK_MATERIALS);
    }
  }, []);

  // Sync state back to local storage
  const saveItems = (newItems: MaterialItem[]) => {
    setItems(newItems);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newItems));
  };

  // Prefill forms if user is logged in
  useEffect(() => {
    if (listModalOpen) {
      setFormArtisanName(user?.email?.split("@")[0] || "");
      setFormShopName(isArtisan ? "My Craft Shop" : "");
      setFormDistrict("");
      setFormState("");
      setFormContact(user?.email || "");
    }
  }, [listModalOpen, user, isArtisan]);

  // Handle list creation
  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formName.trim() ||
      !formQuantity.trim() ||
      !formDescription.trim() ||
      !formContact.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const priceVal = formType === "Free" ? 0 : parseFloat(formPrice);
    if (formType === "Paid" && (isNaN(priceVal) || priceVal <= 0)) {
      toast.error("Please enter a valid price greater than ₹0.");
      return;
    }

    const newItem: MaterialItem = {
      id: String(Date.now()),
      name: formName.trim(),
      category: formCategory,
      description: formDescription.trim(),
      price: priceVal,
      quantity: formQuantity.trim(),
      artisanName: formArtisanName.trim() || "Anonymous Artisan",
      shopName: formShopName.trim() || "Independent Maker",
      district: formDistrict.trim() || "Local District",
      state: formState.trim() || "India",
      contact: formContact.trim(),
      image: formImage || CATEGORY_IMAGES[formCategory] || CATEGORY_IMAGES.General,
      createdAt: new Date().toISOString().split("T")[0],
      condition: formCondition,
      views: 0,
    };

    const updated = [newItem, ...items];
    saveItems(updated);
    setListModalOpen(false);
    toast.success("Listing created successfully!");

    // Reset Form
    setFormName("");
    setFormDescription("");
    setFormPrice("");
    setFormQuantity("");
    setFormCondition("Good");
    setFormImage("");
    setImagePreview("");
  };

  // Handle Request Confirmation
  const handleConfirmRequest = () => {
    if (!selectedItem) return;
    setConfirmModalOpen(true);
  };

  // Finalize Request after confirmation
  const handleFinalizeRequest = () => {
    if (!selectedItem) return;

    const messageTemplate = `Namaste ${selectedItem.artisanName}, I saw your listing for "${selectedItem.name}" (${selectedItem.quantity}) on the KalaKart Material Exchange. I would like to request/purchase this material. Let me know if it is still available!`;

    // Copy to clipboard
    navigator.clipboard.writeText(messageTemplate);

    // Mark as Claimed locally and increment views
    const updated = items.map((itm) =>
      itm.id === selectedItem.id ? { ...itm, isClaimed: true, views: (itm.views || 0) + 1 } : itm,
    );
    saveItems(updated);

    toast.success("Request sent successfully!");
    setConfirmModalOpen(false);
    setRequestModalOpen(false);
  };

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormImage(reader.result as string);
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Filter listings
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.artisanName.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = activeCategory === "All" || item.category === activeCategory;

    const matchesType =
      activeType === "All" ||
      (activeType === "Free" && item.price === 0) ||
      (activeType === "Paid" && item.price > 0);

    const matchesPrice =
      (priceRange.min === "" || item.price >= parseFloat(priceRange.min)) &&
      (priceRange.max === "" || item.price <= parseFloat(priceRange.max));

    return matchesSearch && matchesCategory && matchesType && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "popular":
        return (b.views || 0) - (a.views || 0);
      default:
        return 0;
    }
  });

  const categories = ["All", "Textiles", "Pottery", "Woodwork", "Metalwork", "General"];

  return (
    <SiteLayout>
      {/* Banner */}
      <section className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/50 border border-emerald-500/30 text-xs font-semibold text-emerald-300">
                <Leaf className="h-3.5 w-3.5" /> Circular Economy Initiative
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Leftover Material Exchange
              </h1>
              <p className="text-emerald-100 text-base md:text-lg leading-relaxed">
                Connect with other artisans to buy, sell, or share unused craft supplies. Trade your
                leftover clay, threads, timber, and metal scrap to build a sustainable, zero-waste
                artisan community.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                onClick={() => setListModalOpen(true)}
                className="rounded-full bg-gradient-warm hover:scale-105 active:scale-95 transition-all text-white px-6 py-6 font-semibold shadow-lg text-md"
              >
                <Plus className="h-5 w-5 mr-1.5" /> List Leftover Material
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-center">
            {[
              { label: "Material Shared", value: "85+ kg Saved" },
              { label: "Active Artisans", value: "40+ Members" },
              { label: "Community Trades", value: "120 Completed" },
              { label: "Eco Impact", value: "100% Repurposed" },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-emerald-200 text-xs uppercase tracking-wider font-semibold">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold font-display text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog */}
      <section className="container mx-auto max-w-5xl px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between mb-8 pb-6 border-b border-border/40">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search leftover yarn, clay, timber..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-input bg-card py-2 pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex gap-2 items-center">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-card border border-input rounded-full px-4 py-2 pr-10 text-sm font-medium cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
              <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>

            {/* Filter Toggle */}
            <Button
              variant={showFilters ? "default" : "outline"}
              onClick={() => setShowFilters(!showFilters)}
              className="rounded-full"
            >
              <Filter className="h-4 w-4 mr-1.5" /> Filters
            </Button>

            {/* Type Toggle */}
            <div className="flex gap-1.5 p-1 bg-muted rounded-full">
              {[
                { id: "All", label: "All" },
                { id: "Free", label: "Free" },
                { id: "Paid", label: "Paid" },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setActiveType(type.id)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer ${
                    activeType === type.id
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="bg-card rounded-xl border border-border/40 p-4 mb-6 animate-in fade-in slide-in-from-top-2 duration-200">
            <h4 className="font-bold text-xs uppercase tracking-wider text-muted-foreground mb-3">
              Price Range Filter
            </h4>
            <div className="flex gap-3 items-center">
              <div className="flex-1">
                <label className="text-xs text-muted-foreground mb-1 block">Min Price (₹)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                  className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                />
              </div>
              <span className="text-muted-foreground pt-5">to</span>
              <div className="flex-1">
                <label className="text-xs text-muted-foreground mb-1 block">Max Price (₹)</label>
                <input
                  type="number"
                  placeholder="Any"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                  className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPriceRange({ min: "", max: "" })}
                className="mt-5"
              >
                Clear
              </Button>
            </div>
          </div>
        )}

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs px-4 py-2 rounded-full font-semibold border transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-primary border-primary text-primary-foreground shadow-md"
                  : "bg-card border-border/80 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-2xl border border-dashed border-border/80 p-8 animate-in fade-in duration-300">
            <div className="relative inline-block mb-4">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl animate-pulse" />
              <div className="relative bg-muted/50 rounded-full p-4 inline-block">
                <ImageIcon className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h3 className="font-display text-xl font-bold text-foreground">No Materials Found</h3>
            <p className="text-muted-foreground text-sm mt-2 max-w-sm mx-auto leading-relaxed">
              We couldn't find any listings matching your filters. Try adjusting your search or
              clearing the filters to see all available materials.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setActiveType("All");
                setPriceRange({ min: "", max: "" });
              }}
              className="mt-4 rounded-full hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Reset All Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {filteredItems.map((item) => {
              const isFree = item.price === 0;

              return (
                <div
                  key={item.id}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl bg-card border border-border/40 shadow-card transition-all duration-300 hover:shadow-warm hover:-translate-y-1 ${
                    item.isClaimed ? "opacity-75 grayscale-[30%]" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/60 text-white backdrop-blur-md">
                      {item.category}
                    </span>
                    <span
                      className={`absolute right-3 top-3 inline-flex px-3 py-1 rounded-full text-xs font-bold shadow-md ${
                        isFree ? "bg-emerald-600 text-white" : "bg-terracotta text-white"
                      }`}
                    >
                      {isFree ? "FREE" : `₹${item.price}`}
                    </span>
                    {/* Condition Badge */}
                    {item.condition && (
                      <span
                        className={`absolute left-3 bottom-3 inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold shadow-md ${
                          item.condition === "Excellent"
                            ? "bg-emerald-500 text-white"
                            : item.condition === "Good"
                              ? "bg-amber-500 text-white"
                              : "bg-orange-500 text-white"
                        }`}
                      >
                        {item.condition}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                      <span className="font-semibold text-primary">{item.quantity} available</span>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {item.createdAt}
                        </span>
                        {item.views && item.views > 0 && (
                          <span className="flex items-center gap-0.5 text-muted-foreground/70">
                            <Star className="h-3 w-3" /> {item.views}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1 group-hover:underline decoration-primary/30 underline-offset-4">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Artisan Row */}
                    <div className="mt-auto pt-4 border-t border-border/40 flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-foreground leading-none">
                            {item.artisanName}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5 leading-none">
                            {item.shopName}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-0.5 text-[10px] text-muted-foreground font-medium max-w-[50%] truncate">
                          <MapPin className="h-3 w-3 shrink-0 text-muted-foreground/60" />{" "}
                          {item.district}, {item.state}
                        </span>

                        <Button
                          disabled={item.isClaimed}
                          onClick={() => {
                            setSelectedItem(item);
                            setRequestModalOpen(true);
                          }}
                          className={`rounded-full py-1 h-8 text-xs font-semibold px-4 transition-all hover:scale-105 active:scale-95 ${
                            item.isClaimed
                              ? "bg-muted border border-border text-muted-foreground cursor-not-allowed"
                              : isFree
                                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20"
                                : "bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/20"
                          }`}
                        >
                          {item.isClaimed ? "Claimed" : isFree ? "Request Free" : "Buy Material"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Listing Form Modal */}
      {listModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg rounded-2xl bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 border my-8">
            <button
              onClick={() => setListModalOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-muted p-1.5 text-muted-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="font-display text-2xl font-bold text-foreground mb-1">
              List Leftover Material
            </h2>
            <p className="text-muted-foreground text-xs mb-5 leading-relaxed">
              Help reduce craft waste. Share or sell your excess raw materials to other community
              artisans.
            </p>

            <form onSubmit={handleCreateListing} className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground">Material Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Pure Silk Yarn"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground">Category *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  >
                    <option value="Textiles">Textiles & Thread</option>
                    <option value="Pottery">Clay & Pottery</option>
                    <option value="Woodwork">Timber & Woodwork</option>
                    <option value="Metalwork">Metal & Brass</option>
                    <option value="General">General / Dyes</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground">Quantity / Amount *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. 5 kg or 4 bundles"
                    value={formQuantity}
                    onChange={(e) => setFormQuantity(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground">Listing Type *</label>
                  <div className="flex gap-2 h-[38px] items-center">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        checked={formType === "Free"}
                        onChange={() => setFormType("Free")}
                      />
                      Free Share
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        checked={formType === "Paid"}
                        onChange={() => setFormType("Paid")}
                      />
                      For Sale
                    </label>
                  </div>
                </div>
              </div>

              {formType === "Paid" && (
                <div className="space-y-1 animate-in fade-in slide-in-from-top-1 duration-200">
                  <label className="text-xs font-bold text-foreground">Price (₹ INR) *</label>
                  <input
                    required
                    type="number"
                    min="1"
                    placeholder="e.g. 500"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground">Material Description *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the material (condition, quality, color, origin)..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground">Condition *</label>
                  <select
                    value={formCondition}
                    onChange={(e) => setFormCondition(e.target.value as "Excellent" | "Good" | "Fair")}
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  >
                    <option value="Excellent">Excellent - Like New</option>
                    <option value="Good">Good - Minor Wear</option>
                    <option value="Fair">Fair - Some Damage</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground">Material Image</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="flex items-center justify-center gap-2 w-full h-[38px] rounded-md border border-input bg-background px-3 py-1.5 text-sm cursor-pointer hover:bg-muted/50 transition-colors"
                    >
                      <Upload className="h-4 w-4" />
                      {imagePreview ? "Change Image" : "Upload Image"}
                    </label>
                  </div>
                </div>
              </div>

              {imagePreview && (
                <div className="relative rounded-lg overflow-hidden border border-border/40">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-32 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFormImage("");
                      setImagePreview("");
                    }}
                    className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="pt-3 border-t border-border/60">
                <h4 className="font-bold text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Artisan Details
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-foreground">Artisan Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      value={formArtisanName}
                      onChange={(e) => setFormArtisanName(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-foreground">
                      Shop / Collective Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Crafts"
                      value={formShopName}
                      onChange={(e) => setFormShopName(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-foreground">District *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Chittoor"
                      value={formDistrict}
                      onChange={(e) => setFormDistrict(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-foreground">State *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Andhra Pradesh"
                      value={formState}
                      onChange={(e) => setFormState(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1 mt-3">
                  <label className="text-xs font-bold text-foreground">Contact Details *</label>
                  <input
                    required
                    type="text"
                    placeholder="Phone, email, or WhatsApp details..."
                    value={formContact}
                    onChange={(e) => setFormContact(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setListModalOpen(false)}
                  className="rounded-full"
                >
                  Cancel
                </Button>
                <Button type="submit" className="rounded-full bg-primary text-white">
                  Publish Listing
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Request Details Modal */}
      {requestModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 border">
            <button
              onClick={() => setRequestModalOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-muted p-1.5 text-muted-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="font-display text-xl font-bold text-foreground mb-1">
              {selectedItem.price === 0
                ? "Request Leftover Material"
                : "Purchase Leftover Material"}
            </h2>
            <p className="text-muted-foreground text-xs mb-4">
              Send a request to collaborate and organize material collection.
            </p>

            {/* Material Card Summary */}
            <div className="flex gap-3 bg-muted/40 p-3 rounded-xl border border-border/30 mb-5 text-sm">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="h-14 w-14 rounded-lg object-cover bg-muted shrink-0"
              />
              <div className="flex-1">
                <h4 className="font-bold text-foreground line-clamp-1">{selectedItem.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-muted-foreground">{selectedItem.quantity}</p>
                  {selectedItem.condition && (
                    <span
                      className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      selectedItem.condition === "Excellent"
                        ? "bg-emerald-500/20 text-emerald-700"
                        : selectedItem.condition === "Good"
                          ? "bg-amber-500/20 text-amber-700"
                          : "bg-orange-500/20 text-orange-700"
                    }`}
                    >
                      {selectedItem.condition}
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold text-primary mt-1">
                  {selectedItem.price === 0 ? "FREE" : `Price: ₹${selectedItem.price}`}
                </p>
              </div>
            </div>

            {/* Artisan Profile Card */}
            <div className="space-y-4 text-sm">
              <div className="bg-card p-4 rounded-xl border border-border/80 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground leading-none">
                      {selectedItem.artisanName}
                    </h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5 leading-none">
                      {selectedItem.shopName}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 text-xs border-t border-border/60">
                  <p className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
                    {selectedItem.district}, {selectedItem.state}
                  </p>
                  <p className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
                    {selectedItem.contact.split("/")[1]?.trim() || selectedItem.contact}
                  </p>
                  <p className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
                    {selectedItem.contact.split("/")[0]?.trim() || selectedItem.contact}
                  </p>
                </div>
              </div>

              {/* Message Template */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-foreground">Message Template</label>
                  <button
                    onClick={() => {
                      const msg = `Namaste ${selectedItem.artisanName}, I saw your listing for "${selectedItem.name}" (${selectedItem.quantity}) on the KalaKart Material Exchange. I would like to request/purchase this material. Let me know if it is still available!`;
                      navigator.clipboard.writeText(msg);
                      toast.success("Message copied to clipboard!");
                    }}
                    className="text-[10px] text-primary font-semibold hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                  >
                    <Copy className="h-3 w-3" /> Copy Text
                  </button>
                </div>
                <div className="bg-muted p-3.5 rounded-lg text-xs italic text-muted-foreground border border-border/40 leading-relaxed">
                  "Namaste {selectedItem.artisanName}, I saw your listing for "{selectedItem.name}"
                  ({selectedItem.quantity}) on the KalaKart Material Exchange. I would like to
                  request/purchase this material..."
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-border/60">
                <Button
                  variant="outline"
                  onClick={() => setRequestModalOpen(false)}
                  className="rounded-full"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirmRequest}
                  className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white inline-flex items-center gap-1"
                >
                  <Check className="h-4 w-4" /> Confirm Request
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 border">
            <div className="text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <Check className="h-6 w-6 text-emerald-600" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Confirm Request
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Are you sure you want to send a request for <span className="font-semibold text-foreground">{selectedItem.name}</span>? The artisan's contact information will be copied to your clipboard.
              </p>
              <div className="flex gap-2 justify-center pt-2">
                <Button
                  variant="outline"
                  onClick={() => setConfirmModalOpen(false)}
                  className="rounded-full"
                >
                  Go Back
                </Button>
                <Button
                  onClick={handleFinalizeRequest}
                  className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Yes, Send Request
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

    </SiteLayout>
  );
}
