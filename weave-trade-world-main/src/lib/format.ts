export const formatINR = (n: number | string) => {
  const num = typeof n === "string" ? parseFloat(n) : n;
  if (!Number.isFinite(num)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);
};

export const AP_DISTRICTS = [
  "Anakapalle",
  "Visakhapatnam",
  "Vizianagaram",
  "Srikakulam",
  "Kakinada",
  "East Godavari",
  "West Godavari",
  "Krishna",
  "Guntur",
  "Nellore",
  "Tirupati",
  "Kurnool",
  "Kadapa",
  "Chittoor",
  "Nandyal",
  "Bapatla",
  "Eluru",
  "Palnadu",
  "Annamayya",
  "Sri Sathya Sai",
  "Alluri Sitharama Raju",
] as const;

export type DistrictData = {
  name: (typeof AP_DISTRICTS)[number];
  specialty: string;
  description: string;
  tagline: string;
};

export const AP_DISTRICTS_DATA: DistrictData[] = [
  {
    name: "Anakapalle",
    specialty: "Etikoppaka Lacquer Toys",
    tagline: "Natural dye lacquer toys and decorative wooden crafts",
    description:
      "Famous for handcrafted toys made from soft wood and colored with natural dyes derived from seeds, lacquer, roots, and leaves.",
  },
  {
    name: "Visakhapatnam",
    specialty: "Simhachalam Stone Carving & Handloom",
    tagline: "Traditional stone sculptures and coastal textiles",
    description:
      "Home to master sculptors who carve intricate deities and figurines from black granite and local soapstone, alongside vibrant coastal cotton handlooms.",
  },
  {
    name: "Vizianagaram",
    specialty: "Bobbili Veena & Jute Crafts",
    tagline: "Saraswati Veenas and eco-friendly jute products",
    description:
      "Renowned globally for carving the majestic Saraswati Veena from a single piece of jackwood, and creating rich, sustainable jute handicrafts.",
  },
  {
    name: "Srikakulam",
    specialty: "Budithi Bell Metal & Ponduru Khadi",
    tagline: "Brass alloy utensils and hand-spun fine Khadi",
    description:
      "Renowned for Budithi alloy metalware with unique mirror-finishes, and the pristine, hand-spun Ponduru Khadi cotton favored by national leaders.",
  },
  {
    name: "Kakinada",
    specialty: "Uppada Jamdani Sarees",
    tagline: "Exquisite hand-woven cotton and silk sarees",
    description:
      "Known for the historic Jamdani weaving style, producing lightweight, translucent sarees with intricate gold and silver zari threads.",
  },
  {
    name: "East Godavari",
    specialty: "Madhavapatnam Handloom & Coir Crafts",
    tagline: "Traditional handlooms and coconut shell art",
    description:
      "A major handloom hub producing high-quality daily wear cotton sarees and decorative home crafts created from local coconut coir.",
  },
  {
    name: "West Godavari",
    specialty: "Narsapur Crochet Lace",
    tagline: "Hand-knit intricate crochet lace home decor",
    description:
      "A global export hub where thousands of women hand-knit beautiful crochet laces, tablecloths, and garments using delicate threads.",
  },
  {
    name: "Krishna",
    specialty: "Kondapalli Toys & Pedana Kalamkari",
    tagline: "Softwood toys and block-printed heritage fabrics",
    description:
      "Famous for Tella Poniki softwood toys depicting village life and mythologies, plus Pedana's natural dye block-printed Kalamkari textile art.",
  },
  {
    name: "Guntur",
    specialty: "Mangalagiri Cotton & Handlooms",
    tagline: "Durable cotton sarees with Nizam borders",
    description:
      "Celebrated for Mangalagiri handloom cotton textiles featuring distinctive golden borders (Nizam border) and high-density thread counts.",
  },
  {
    name: "Nellore",
    specialty: "Venkatagiri Zari Sarees",
    tagline: "Royal fine cotton and silk weaves with heavy gold zari",
    description:
      "Famous since the 17th century for weaving lightweight, breathable sarees with pure silver and gold zari work, once favored by royalty.",
  },
  {
    name: "Tirupati",
    specialty: "Srikalahasti Kalamkari & Wood Carving",
    tagline: "Pen-drawn mythological tapestries and wooden sculptures",
    description:
      "The birthplace of pen-drawn Kalamkari tapestries depicting epics in organic dyes, alongside sacred wood carvings from local red sanders.",
  },
  {
    name: "Kurnool",
    specialty: "Yemmiganur Weaving & Handloom",
    tagline: "High-quality durable bedsheets and cotton handlooms",
    description:
      "One of the oldest cooperative weaving centers in India, producing exceptionally durable bedcovers, towels, and plain-weave cotton fabrics.",
  },
  {
    name: "Kadapa",
    specialty: "Madhavaram Silk Sarees & Limestone Art",
    tagline: "Bridal silk weaves and carved stone models",
    description:
      "Noted for Madhavaram silk sarees woven with petu borders, and stone artisans carving fine monuments out of famous local limestone.",
  },
  {
    name: "Chittoor",
    specialty: "Madanapalle Silk & Terracotta Pottery",
    tagline: "Glossy silk fabrics and organic clay pottery",
    description:
      "A hub for premium mulberry silk weaving and traditional black and red clay pottery crafted by village potters using ancient kiln methods.",
  },
  {
    name: "Nandyal",
    specialty: "Ahobilam Leather Puppets",
    tagline: "Shadow puppets crafted from translucent goat hide",
    description:
      "Famed for crafting translucent, colorfully painted leather puppets used in traditional shadow puppetry theater (Tholu Bommalata).",
  },
  {
    name: "Bapatla",
    specialty: "Chirala Handlooms",
    tagline: "Real Madras Handkerchiefs and tie-and-dye weaving",
    description:
      "Famous for double-ikat tie-and-dye fabrics and the historic Real Madras Handkerchief weaves exported globally for centuries.",
  },
  {
    name: "Eluru",
    specialty: "Leather Puppetry & Pile Carpets",
    tagline: "Eco-friendly wool carpets and painted leather crafts",
    description:
      "Renowned for Indo-Persian style hand-knotted woolen pile carpets and traditional hand-painted leather decorative items.",
  },
  {
    name: "Palnadu",
    specialty: "Dachepalli Stone Craft",
    tagline: "Hand-sculpted stone artifacts and cookware",
    description:
      "Famous for sculpting daily-use traditional stone grinders, mortars, and intricate decorative figurines from local sedimentary rock.",
  },
  {
    name: "Annamayya",
    specialty: "Brassware & Silk Weaving",
    tagline: "Cast brass religious items and silk fabrics",
    description:
      "Home to bell-metal smiths casting brass lamps and bells, alongside local silk handlooms in traditional designs.",
  },
  {
    name: "Sri Sathya Sai",
    specialty: "Dharmavaram Silk Sarees",
    tagline: "Heavy silk sarees with grand pallus and borders",
    description:
      "The 'Silk City' of Andhra Pradesh, famous for weaving broad-bordered wedding silk sarees with dual-shade layouts and grand gold designs.",
  },
  {
    name: "Alluri Sitharama Raju",
    specialty: "Araku Tribal Bamboo & painting",
    tagline: "Forest bamboo storage baskets and tribal paintings",
    description:
      "Showcasing Araku tribal heritage with hand-woven bamboo baskets, decorative wind-chimes, and colorful paintings illustrating tribal folklore.",
  },
];
