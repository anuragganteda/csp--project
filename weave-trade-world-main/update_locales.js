const fs = require("fs");
const path = require("path");

const newEnKeys = {
  // New UI keys
  "404.title": "Page not found",
  "404.description": "The page you're looking for has wandered off the loom.",
  "error.title": "Something went wrong",
  "error.description": "We hit a snag loading this page. Try again, or head back to the home page.",
  "error.goHome": "Go home",
  "nav.artisanDashboard": "Artisan Dashboard",
  "nav.becomeSeller": "Become a Seller",
  "button.signOut": "Sign out",
  "button.pleaseWait": "Please wait…",
  "onboarding.title": "Open your artisan shop",
  "onboarding.subtitle":
    "Tell us about your craft. This is what customers will see on your profile.",
  "onboarding.address": "Address (optional)",
  "onboarding.profilePhoto": "Profile Photo URL (optional)",
  "onboarding.aboutCraft": "About your craft",
  "onboarding.bioPlaceholder": "Tell customers your story…",
  "onboarding.settingUp": "Setting up…",
  "onboarding.shopName": "Shop Name",
  "onboarding.craftSpecialty": "Craft Specialty",
  "onboarding.district": "District",
  "onboarding.selectDistrict": "Select district",
  "dashboard.productForm.imagesPlaceholder": "One per line, or comma-separated",
  "dashboard.productForm.imagesHelp":
    "Paste image URLs (e.g., from Unsplash). Drag-and-drop upload coming soon.",
  "dashboard.productForm.saving": "Saving…",
  "dashboard.table.actions": "Actions",
  "dashboard.table.product": "Product",
  "dashboard.table.price": "Price",
  "dashboard.table.stock": "Stock",
  "dashboard.table.rating": "Rating",
  "toast.productDeleted": "Product deleted",
  "toast.productAdded": "Product added",
  "toast.productUpdated": "Product updated",
  "toast.failed": "Failed",
  "toast.orderFailed": "Order failed",
  "button.sending": "Sending…",
  "shop.results.search": 'Results for "{q}"',
  "shop.pagination.info": "Page {page} of {totalPages}",
  "product.byArtisan": "By {shopName}",
  "validation.passwordMin": "At least 8 characters",
  "validation.nameRequired": "Name is required",
  "validation.pinCodeRegex": "6-digit PIN code",
  "toast.subscribeSuccess": "Thanks for subscribing!",
  "footer.handmadeText": "Handmade with care in India.",
  "order.status.pending": "Pending",
  "order.status.confirmed": "Confirmed",
  "order.status.shipped": "Shipped",
  "order.status.delivered": "Delivered",
  "order.status.cancelled": "Cancelled",
  "checkout.donation.label": "Round up ₹50 to support artisan training programs",
  "checkout.donation.summary": "Artisan Training Support",
  "orders.includesDonation": "Includes support contribution of {amount}",

  // AP Districts
  "district.Anakapalle.name": "Anakapalle",
  "district.Anakapalle.specialty": "Etikoppaka Lacquer Toys",
  "district.Anakapalle.tagline": "Natural dye lacquer toys and decorative wooden crafts",
  "district.Anakapalle.description":
    "Famous for handcrafted toys made from soft wood and colored with natural dyes derived from seeds, lacquer, roots, and leaves.",
  "district.Visakhapatnam.name": "Visakhapatnam",
  "district.Visakhapatnam.specialty": "Simhachalam Stone Carving & Handloom",
  "district.Visakhapatnam.tagline": "Traditional stone sculptures and coastal textiles",
  "district.Visakhapatnam.description":
    "Home to master sculptors who carve intricate deities and figurines from black granite and local soapstone, alongside vibrant coastal cotton handlooms.",
  "district.Vizianagaram.name": "Vizianagaram",
  "district.Vizianagaram.specialty": "Bobbili Veena & Jute Crafts",
  "district.Vizianagaram.tagline": "Saraswati Veenas and eco-friendly jute products",
  "district.Vizianagaram.description":
    "Renowned globally for carving the majestic Saraswati Veena from a single piece of jackwood, and creating rich, sustainable jute handicrafts.",
  "district.Srikakulam.name": "Srikakulam",
  "district.Srikakulam.specialty": "Budithi Bell Metal & Ponduru Khadi",
  "district.Srikakulam.tagline": "Brass alloy utensils and hand-spun fine Khadi",
  "district.Srikakulam.description":
    "Renowned for Budithi alloy metalware with unique mirror-finishes, and the pristine, hand-spun Ponduru Khadi cotton favored by national leaders.",
  "district.Kakinada.name": "Kakinada",
  "district.Kakinada.specialty": "Uppada Jamdani Sarees",
  "district.Kakinada.tagline": "Exquisite hand-woven cotton and silk sarees",
  "district.Kakinada.description":
    "Known for the historic Jamdani weaving style, producing lightweight, translucent sarees with intricate gold and silver zari threads.",
  "district.East Godavari.name": "East Godavari",
  "district.East Godavari.specialty": "Madhavapatnam Handloom & Coir Crafts",
  "district.East Godavari.tagline": "Traditional handlooms and coconut shell art",
  "district.East Godavari.description":
    "A major handloom hub producing high-quality daily wear cotton sarees and decorative home crafts created from local coconut coir.",
  "district.West Godavari.name": "West Godavari",
  "district.West Godavari.specialty": "Narsapur Crochet Lace",
  "district.West Godavari.tagline": "Hand-knit intricate crochet lace home decor",
  "district.West Godavari.description":
    "A global export hub where thousands of women hand-knit beautiful crochet laces, tablecloths, and garments using delicate threads.",
  "district.Krishna.name": "Krishna",
  "district.Krishna.specialty": "Kondapalli Toys & Pedana Kalamkari",
  "district.Krishna.tagline": "Softwood toys and block-printed heritage fabrics",
  "district.Krishna.description":
    "Famous for Tella Poniki softwood toys depicting village life and mythologies, plus Pedana's natural dye block-printed Kalamkari textile art.",
  "district.Guntur.name": "Guntur",
  "district.Guntur.specialty": "Mangalagiri Cotton & Handlooms",
  "district.Guntur.tagline": "Durable cotton sarees with Nizam borders",
  "district.Guntur.description":
    "Celebrated for Mangalagiri handloom cotton textiles featuring distinctive golden borders (Nizam border) and high-density thread counts.",
  "district.Nellore.name": "Nellore",
  "district.Nellore.specialty": "Venkatagiri Zari Sarees",
  "district.Nellore.tagline": "Royal fine cotton and silk weaves with heavy gold zari",
  "district.Nellore.description":
    "Famous since the 17th century for weaving lightweight, breathable sarees with pure silver and gold zari work, once favored by royalty.",
  "district.Tirupati.name": "Tirupati",
  "district.Tirupati.specialty": "Srikalahasti Kalamkari & Wood Carving",
  "district.Tirupati.tagline": "Pen-drawn mythological tapestries and wooden sculptures",
  "district.Tirupati.description":
    "The birthplace of pen-drawn Kalamkari tapestries depicting epics in organic dyes, alongside sacred wood carvings from local red sanders.",
  "district.Kurnool.name": "Kurnool",
  "district.Kurnool.specialty": "Yemmiganur Weaving & Handloom",
  "district.Kurnool.tagline": "High-quality durable bedsheets and cotton handlooms",
  "district.Kurnool.description":
    "One of the oldest cooperative weaving centers in India, producing exceptionally durable bedcovers, towels, and plain-weave cotton fabrics.",
  "district.Kadapa.name": "Kadapa",
  "district.Kadapa.specialty": "Madhavaram Silk Sarees & Limestone Art",
  "district.Kadapa.tagline": "Bridal silk weaves and carved stone models",
  "district.Kadapa.description":
    "Noted for Madhavaram silk sarees woven with petu borders, and stone artisans carving fine monuments out of famous local limestone.",
  "district.Chittoor.name": "Chittoor",
  "district.Chittoor.specialty": "Madanapalle Silk & Terracotta Pottery",
  "district.Chittoor.tagline": "Glossy silk fabrics and organic clay pottery",
  "district.Chittoor.description":
    "A hub for premium mulberry silk weaving and traditional black and red clay pottery crafted by village potters using ancient kiln methods.",
  "district.Nandyal.name": "Nandyal",
  "district.Nandyal.specialty": "Ahobilam Leather Puppets",
  "district.Nandyal.tagline": "Shadow puppets crafted from translucent goat hide",
  "district.Nandyal.description":
    "Famed for crafting translucent, colorfully painted leather puppets used in traditional shadow puppetry theater (Tholu Bommalata).",
  "district.Bapatla.name": "Bapatla",
  "district.Bapatla.specialty": "Chirala Handlooms",
  "district.Bapatla.tagline": "Real Madras Handkerchiefs and tie-and-dye weaving",
  "district.Bapatla.description":
    "Famous for double-ikat tie-and-dye fabrics and the historic Real Madras Handkerchief weaves exported globally for centuries.",
  "district.Eluru.name": "Eluru",
  "district.Eluru.specialty": "Leather Puppetry & Pile Carpets",
  "district.Eluru.tagline": "Eco-friendly wool carpets and painted leather crafts",
  "district.Eluru.description":
    "Renowned for Indo-Persian style hand-knotted woolen pile carpets and traditional hand-painted leather decorative items.",
  "district.Palnadu.name": "Palnadu",
  "district.Palnadu.specialty": "Dachepalli Stone Craft",
  "district.Palnadu.tagline": "Hand-sculpted stone artifacts and cookware",
  "district.Palnadu.description":
    "Famous for sculpting daily-use traditional stone grinders, mortars, and intricate decorative figurines from local sedimentary rock.",
  "district.Annamayya.name": "Annamayya",
  "district.Annamayya.specialty": "Brassware & Silk Weaving",
  "district.Annamayya.tagline": "Cast brass religious items and silk fabrics",
  "district.Annamayya.description":
    "Home to bell-metal smiths casting brass lamps and bells, alongside local silk handlooms in traditional designs.",
  "district.Sri Sathya Sai.name": "Sri Sathya Sai",
  "district.Sri Sathya Sai.specialty": "Dharmavaram Silk Sarees",
  "district.Sri Sathya Sai.tagline": "Heavy silk sarees with grand pallus and borders",
  "district.Sri Sathya Sai.description":
    "The 'Silk City' of Andhra Pradesh, famous for weaving broad-bordered wedding silk sarees with dual-shade layouts and grand gold designs.",
  "district.Alluri Sitharama Raju.name": "Alluri Sitharama Raju",
  "district.Alluri Sitharama Raju.specialty": "Araku Tribal Bamboo & painting",
  "district.Alluri Sitharama Raju.tagline": "Forest bamboo storage baskets and tribal paintings",
  "district.Alluri Sitharama Raju.description":
    "Showcasing Araku tribal heritage with hand-woven bamboo baskets, decorative wind-chimes, and colorful paintings illustrating tribal folklore.",

  // Categories
  Pottery: "Pottery",
  Handloom: "Handloom",
  Paintings: "Paintings",
  "Wooden Crafts": "Wooden Crafts",
  "Bamboo Crafts": "Bamboo Crafts",
  "Tribal Art": "Tribal Art",
  Jewelry: "Jewelry",
  "Home Decor": "Home Decor",
  "Hand-thrown terracotta and stoneware": "Hand-thrown terracotta and stoneware",
  "Authentic handwoven textiles": "Authentic handwoven textiles",
  "Traditional folk and tribal paintings": "Traditional folk and tribal paintings",
  "Carved wooden art and decor": "Carved wooden art and decor",
  "Eco-friendly bamboo creations": "Eco-friendly bamboo creations",
  "Heritage tribal artwork": "Heritage tribal artwork",
  "Handcrafted ethnic jewelry": "Handcrafted ethnic jewelry",
  "Artisanal home accents": "Artisanal home accents",

  // Specialties
  pottery: "pottery",
  Crafts: "Crafts",
};

const newHiKeys = {
  // New UI keys
  "404.title": "पृष्ठ नहीं मिला",
  "404.description": "जिस पृष्ठ को आप खोज रहे हैं वह कहीं खो गया है।",
  "error.title": "कुछ गलत हो गया",
  "error.description":
    "इस पृष्ठ को लोड करने में हमें कुछ समस्या आई। पुनः प्रयास करें, या मुख्य पृष्ठ पर वापस जाएं।",
  "error.goHome": "मुख्य पृष्ठ पर जाएं",
  "nav.artisanDashboard": "कलाकार डैशबोर्ड",
  "nav.becomeSeller": "विक्रेता बनें",
  "button.signOut": "साइन आउट",
  "button.pleaseWait": "कृपया प्रतीक्षा करें…",
  "onboarding.title": "अपनी कलाकार दुकान खोलें",
  "onboarding.subtitle": "हमें अपने शिल्प के बारे में बताएं। ग्राहक आपकी प्रोफ़ाइल पर यही देखेंगे।",
  "onboarding.address": "पता (वैकल्पिक)",
  "onboarding.profilePhoto": "प्रोफ़ाइल फ़ोटो URL (वैकल्पिक)",
  "onboarding.aboutCraft": "अपने शिल्प के बारे में",
  "onboarding.bioPlaceholder": "ग्राहकों को अपनी कहानी बताएं…",
  "onboarding.settingUp": "सेटअप किया जा रहा है…",
  "onboarding.shopName": "दुकान का नाम",
  "onboarding.craftSpecialty": "शिल्प विशेषता",
  "onboarding.district": "जिला",
  "onboarding.selectDistrict": "जिला चुनें",
  "dashboard.productForm.imagesPlaceholder": "प्रति पंक्ति एक, या अल्पविराम से अलग",
  "dashboard.productForm.imagesHelp":
    "छवि URL पेस्ट करें (उदा. अनस्प्लैश से)। ड्रैग-एंड-ड्रॉप अपलोड जल्द ही आ रहा है।",
  "dashboard.productForm.saving": "सहेजा जा रहा है…",
  "dashboard.table.actions": "कार्रवाई",
  "dashboard.table.product": "उत्पाद",
  "dashboard.table.price": "कीमत",
  "dashboard.table.stock": "स्टॉक",
  "dashboard.table.rating": "रेटिंग",
  "toast.productDeleted": "उत्पाद हटा दिया गया",
  "toast.productAdded": "उत्पाद जोड़ा गया",
  "toast.productUpdated": "उत्पाद अपडेट किया गया",
  "toast.failed": "विफल रहा",
  "toast.orderFailed": "ऑर्डर विफल रहा",
  "button.sending": "भेजा जा रहा है…",
  "shop.results.search": '"{q}" के लिए परिणाम',
  "shop.pagination.info": "पृष्ठ {page} / {totalPages}",
  "product.byArtisan": "{shopName} द्वारा",
  "validation.passwordMin": "कम से कम 8 अक्षर",
  "validation.nameRequired": "नाम आवश्यक है",
  "validation.pinCodeRegex": "6-अंकीय पिन कोड",
  "toast.subscribeSuccess": "सदस्यता लेने के लिए धन्यवाद!",
  "footer.handmadeText": "भारत में ध्यान से हस्तनिर्मित।",
  "order.status.pending": "लंबित",
  "order.status.confirmed": "पुष्टि की गई",
  "order.status.shipped": "भेजा गया",
  "order.status.delivered": "वितरित",
  "order.status.cancelled": "रद्द किया गया",
  "checkout.donation.label": "कारीगर प्रशिक्षण कार्यक्रमों का समर्थन करने के लिए ₹50 राउंड अप करें",
  "checkout.donation.summary": "कारीगर प्रशिक्षण सहायता",
  "orders.includesDonation": "इसमें {amount} का समर्थन योगदान शामिल है",

  // AP Districts
  "district.Anakapalle.name": "अनाकापल्ली",
  "district.Anakapalle.specialty": "एतिकाप्पका लाख के खिलौने",
  "district.Anakapalle.tagline": "प्राकृतिक रंग लाख के खिलौने और सजावटी लकड़ी के शिल्प",
  "district.Anakapalle.description":
    "मुलायम लकड़ी से बने और बीज, लाख, जड़ों और पत्तियों से प्राप्त प्राकृतिक रंगों से रंगे हस्तनिर्मित खिलौनों के लिए प्रसिद्ध।",
  "district.Visakhapatnam.name": "विशाखापत्तनम",
  "district.Visakhapatnam.specialty": "सिम्हाचलम पत्थर नक्काशी और हथकरघा",
  "district.Visakhapatnam.tagline": "पारंपरिक पत्थर की मूर्तियां और तटीय वस्त्र",
  "district.Visakhapatnam.description":
    "उन मास्टर मूर्तिकारों का घर जो काले ग्रेनाइट और स्थानीय सोपस्टोन से जटिल देवी-देवताओं और मूर्तियों को तराशते हैं, साथ ही जीवंत तटीय सूती हथकरघा भी बनाते हैं।",
  "district.Vizianagaram.name": "विजयनगरम",
  "district.Vizianagaram.specialty": "बोब्बिली वीणा और जूट शिल्प",
  "district.Vizianagaram.tagline": "सरस्वती वीणा और पर्यावरण के अनुकूल जूट उत्पाद",
  "district.Vizianagaram.description":
    "कटहल की लकड़ी के एक टुकड़े से राजसी सरस्वती वीणा को तराशने और समृद्ध, टिकाऊ जूट हस्तशिल्प बनाने के लिए विश्व स्तर पर प्रसिद्ध।",
  "district.Srikakulam.name": "श्रीकाकुलम",
  "district.Srikakulam.specialty": "बुदिथी बेल मेटल और पोंदुरु खादी",
  "district.Srikakulam.tagline": "पीतल मिश्र धातु के बर्तन और हाथ से बुनी महीन खादी",
  "district.Srikakulam.description":
    "अद्वितीय दर्पण-फिनिश वाले बुदिथी मिश्र धातु धातु के बर्तनों और राष्ट्रीय नेताओं द्वारा पसंद की जाने वाली प्राचीन, हाथ से बुनी पोंदुरु खादी कपास के लिए प्रसिद्ध।",
  "district.Kakinada.name": "काकीनाडा",
  "district.Kakinada.specialty": "उप्पदा जामदानी साड़ियाँ",
  "district.Kakinada.tagline": "उत्कृष्ट हाथ से बुनी हुई सूती और रेशमी साड़ियाँ",
  "district.Kakinada.description":
    "ऐतिहासिक जामदानी बुनाई शैली के लिए जाना जाता है, जो जटिल सोने और चांदी के जरी के धागों के साथ हल्के, पारदर्शी साड़ियों का उत्पादन करती है।",
  "district.East Godavari.name": "पूर्वी गोदावरी",
  "district.East Godavari.specialty": "माधवपट्टनम हथकरघा और कॉयर शिल्प",
  "district.East Godavari.tagline": "पारंपरिक हथकरघा और नारियल के छिलके की कला",
  "district.East Godavari.description":
    "एक प्रमुख हथकरघा केंद्र जो उच्च गुणवत्ता वाली दैनिक पहनने की सूती साड़ियाँ और स्थानीय नारियल जटा से बने सजावटी घरेलू शिल्प का उत्पादन करता है।",
  "district.West Godavari.name": "पश्चिमी गोदावरी",
  "district.West Godavari.specialty": "नरसापुर क्रोशिया लेस",
  "district.West Godavari.tagline": "हाथ से बुना हुआ जटिल क्रोशिया लेस गृह सज्जा",
  "district.West Godavari.description":
    "एक वैश्विक निर्यात केंद्र जहां हजारों महिलाएं नाजुक धागों का उपयोग करके सुंदर क्रोशिया लेस, मेजपोश और परिधान बुनती हैं।",
  "district.Krishna.name": "कृष्णा",
  "district.Krishna.specialty": "कोंडापल्ली खिलौने और पेडाना कलमकारी",
  "district.Krishna.tagline": "मुलायम लकड़ी के खिलौने और ब्लॉक-मुद्रित विरासत कपड़े",
  "district.Krishna.description":
    "ग्रामीण जीवन और पौराणिक कथाओं को दर्शाने वाले तेल्ला पोनिकी मुलायम लकड़ी के खिलौनों के साथ-साथ पेडाना की प्राकृतिक रंग ब्लॉक-मुद्रित कलमकारी कपड़ा कला के लिए प्रसिद्ध।",
  "district.Guntur.name": "गुंटूर",
  "district.Guntur.specialty": "मंगलगिरी सूती और हथकरघा",
  "district.Guntur.tagline": "निज़ाम बॉर्डर वाली टिकाऊ सूती साड़ियाँ",
  "district.Guntur.description":
    "विशिष्ट सुनहरी सीमाओं (निज़ाम सीमा) और उच्च घनत्व वाले धागे की संख्या की विशेषता वाले मंगलगिरी हथकरघा सूती कपड़ों के लिए प्रसिद्ध।",
  "district.Nellore.name": "नेल्लोर",
  "district.Nellore.specialty": "वेंकटगिरी जरी साड़ियाँ",
  "district.Nellore.tagline": "भारी सोने की जरी के साथ शाही महीन सूती और रेशमी बुनाई",
  "district.Nellore.description":
    "शुद्ध चांदी और सोने की जरी के काम से हल्की, सांस लेने योग्य साड़ियों की बुनाई के लिए 17वीं शताब्दी से प्रसिद्ध, जिन्हें कभी रॉयल्टी द्वारा पसंद किया जाता था।",
  "district.Tirupati.name": "तिरुपति",
  "district.Tirupati.specialty": "श्रीकालहस्ती कलमकारी और लकड़ी की नक्काशी",
  "district.Tirupati.tagline": "पेन से बने पौराणिक टेपेस्ट्री और लकड़ी की मूर्तियां",
  "district.Tirupati.description":
    "जैविक रंगों में महाकाव्यों को चित्रित करने वाली पेन से खींची गई कलमकारी टेपेस्ट्री का जन्मस्थान, साथ ही स्थानीय लाल चंदन से पवित्र लकड़ी की नक्काशी।",
  "district.Kurnool.name": "कर्नूल",
  "district.Kurnool.specialty": "येम्मिगानुर बुनाई और हथकरघा",
  "district.Kurnool.tagline": "उच्च गुणवत्ता वाली टिकाऊ चादरें और सूती हथकरघा",
  "district.Kurnool.description":
    "भारत में सबसे पुराने सहकारी बुनाई केंद्रों में से एक, जो असाधारण रूप से टिकाऊ बेडकवर, तौलिये और सादे-बुनाई वाले सूती कपड़ों का उत्पादन करता है।",
  "district.Kadapa.name": "कड़पा",
  "district.Kadapa.specialty": "माधवरम रेशमी साड़ियाँ और चूना पत्थर कला",
  "district.Kadapa.tagline": "दुल्हन की रेशमी बुनाई और नक्काशीदार पत्थर के मॉडल",
  "district.Kadapa.description":
    "पेटू बॉर्डर के साथ बुनी गई माधवरम सिल्क साड़ियों और प्रसिद्ध स्थानीय चूना पत्थर से महीन स्मारकों को तराशने वाले पत्थर के कारीगरों के लिए प्रसिद्ध।",
  "district.Chittoor.name": "चित्तूर",
  "district.Chittoor.specialty": "मदनपल्ले रेशम और टेराकोटा मिट्टी के बर्तन",
  "district.Chittoor.tagline": "चमकदार रेशमी कपड़े और जैविक मिट्टी के बर्तन",
  "district.Chittoor.description":
    "प्रीमियम शहतूत रेशम बुनाई और प्राचीन भट्ठा विधियों का उपयोग करके ग्रामीण कुम्हारों द्वारा तैयार किए गए पारंपरिक काले और लाल मिट्टी के बर्तनों का एक केंद्र।",
  "district.Nandyal.name": "नंद्याल",
  "district.Nandyal.specialty": "अहोबिलम चमड़े की कठपुतलियाँ",
  "district.Nandyal.tagline": "पारभासी बकरी की खाल से बनी छाया कठपुतलियाँ",
  "district.Nandyal.description":
    "पारंपरिक छाया कठपुतली थिएटर (थोलू बोम्मलता) में उपयोग की जाने वाली पारभासी, रंगीन चित्रित चमड़े की कठपुतलियों के निर्माण के लिए प्रसिद्ध।",
  "district.Bapatla.name": "बापटला",
  "district.Bapatla.specialty": "चीराला हथकरघा",
  "district.Bapatla.tagline": "असली मद्रास रुमाल और बांधनी बुनाई",
  "district.Bapatla.description":
    "डबल-इकत बांधनी वस्त्रों और सदियों से विश्व स्तर पर निर्यात किए जाने वाले ऐतिहासिक असली मद्रास रुमाल बुनाई के लिए प्रसिद्ध।",
  "district.Eluru.name": "एलुरु",
  "district.Eluru.specialty": "चमड़े की कठपुतली और कालीन",
  "district.Eluru.tagline": "पर्यावरण के अनुकूल ऊनी कालीन और चित्रित चमड़े के शिल्प",
  "district.Eluru.description":
    "इंडो-फारसी शैली के हाथ से बुने ऊनी कालीनों और पारंपरिक हाथ से चित्रित चमड़े की सजावटी वस्तुओं के लिए प्रसिद्ध।",
  "district.Palnadu.name": "पलनाडु",
  "district.Palnadu.specialty": "दाचेपल्ली पत्थर शिल्प",
  "district.Palnadu.tagline": "हाथ से तराशी गई पत्थर की कलाकृतियां और खाना पकाने के बर्तन",
  "district.Palnadu.description":
    "स्थानीय तलछटी चट्टान से दैनिक उपयोग के पारंपरिक पत्थर के ग्राइंडर, मोर्टार और जटिल सजावटी मूर्तियों को तराशने के लिए प्रसिद्ध।",
  "district.Annamayya.name": "अन्नमय्या",
  "district.Annamayya.specialty": "पीतल के बर्तन और रेशम बुनाई",
  "district.Annamayya.tagline": "ढले हुए पीतल की धार्मिक वस्तुएं और रेशमी कपड़े",
  "district.Annamayya.description":
    "पारंपरिक डिजाइनों में स्थानीय रेशम हथकरघा के साथ-साथ पीतल के लैंप और घंटियों को ढालने वाले बेल-मेटल स्मिथों का घर।",
  "district.Sri Sathya Sai.name": "श्री सत्य साई",
  "district.Sri Sathya Sai.specialty": "धर्मावरम सिल्क साड़ियाँ",
  "district.Sri Sathya Sai.tagline": "भव्य पल्लू और बॉर्डर वाली भारी रेशमी साड़ियाँ",
  "district.Sri Sathya Sai.description":
    "आंध्र प्रदेश का 'सिल्क सिटी', दोहरे शेड लेआउट और भव्य सोने के डिजाइनों के साथ चौड़ी बॉर्डर वाली शादी की सिल्क साड़ियों की बुनाई के लिए प्रसिद्ध।",
  "district.Alluri Sitharama Raju.name": "अल्लूरी सीताराम राजू",
  "district.Alluri Sitharama Raju.specialty": "अराकू जनजातीय बांस और चित्रकला",
  "district.Alluri Sitharama Raju.tagline": "वन बांस भंडारण टोकरियाँ और आदिवासी चित्र",
  "district.Alluri Sitharama Raju.description":
    "हाथ से बुनी हुई बांस की टोकरियों, सजावटी विंड-चाइम्स और आदिवासी लोककथाओं को चित्रित करने वाले रंगीन चित्रों के साथ अराकू आदिवासी विरासत का प्रदर्शन।",

  // Categories
  Pottery: "मिट्टी के बर्तन",
  Handloom: "हैंडलूम",
  Paintings: "चित्रकारी",
  "Wooden Crafts": "लकड़ी के शिल्प",
  "Bamboo Crafts": "बांस के शिल्प",
  "Tribal Art": "आदिवासी कला",
  Jewelry: "आभूषण",
  "Home Decor": "गृह सज्जा",
  "Hand-thrown terracotta and stoneware": "हाथ से बने टेराकोटा और स्टोनवेयर",
  "Authentic handwoven textiles": "प्रामाणिक हाथ से बुने हुए कपड़े",
  "Traditional folk and tribal paintings": "पारंपरिक लोक और आदिवासी चित्र",
  "Carved wooden art and decor": "नक्काशीदार लकड़ी की कला और सजावट",
  "Eco-friendly bamboo creations": "पर्यावरण के अनुकूल बांस की कृतियां",
  "Heritage tribal artwork": "विरासत आदिवासी कलाकृति",
  "Handcrafted ethnic jewelry": "हस्तनिर्मित जातीय आभूषण",
  "Artisanal home accents": "कारीगर गृह सज्जा उत्पाद",

  // Specialties
  pottery: "मिट्टी के बर्तन",
  Crafts: "शिल्प",

  // Seeded Artisan Specialties & Bios
  Jewelry: "आभूषण",
  "Wooden Crafts": "लकड़ी के शिल्प",
  "Bamboo Crafts": "बांस के शिल्प",
  "Tribal Art": "आदिवासी कला",
  "Home Decor": "गृह सज्जा",
  "Third-generation artisan preserving ancestral techniques passed down through the family.":
    "तीसरी पीढ़ी के कारीगर जो परिवार में चली आ रही पैतृक तकनीकों को संरक्षित कर रहे हैं।",
  "Award-winning artisan recognized by the state handicrafts board.":
    "राज्य हस्तशिल्प बोर्ड द्वारा मान्यता प्राप्त पुरस्कार विजेता कारीगर।",
  "A women-led cooperative dedicated to empowering local craft communities.":
    "स्थानीय शिल्प समुदायों को सशक्त बनाने के लिए समर्पित महिलाओं के नेतृत्व वाली सहकारी संस्था।",
  "Reviving forgotten village crafts and training young apprentices.":
    "भूले हुए ग्रामीण शिल्पों को पुनर्जीवित करना और युवा प्रशिक्षुओं को प्रशिक्षित करना।",
  "Working with natural materials sourced sustainably from local forests.":
    "स्थानीय जंगलों से सतत रूप से प्राप्त प्राकृतिक सामग्रियों के साथ काम करना।",
  "Trained under master craftsmen, blending traditional motifs with contemporary design.":
    "मास्टर कारीगरों के अधीन प्रशिक्षित, समकालीन डिजाइन के साथ पारंपरिक रूपांकनों का सम्मिश्रण।",
  "new generation pottery available": "नई पीढ़ी के मिट्टी के बर्तन उपलब्ध हैं",
  "Only hand made crafts with latest ideas on birthday, anniversary, special days":
    "केवल जन्मदिन, वर्षगांठ, विशेष दिनों पर नवीनतम विचारों के साथ हस्तनिर्मित शिल्प",

  // Seeded Product Names & Descriptions
  "Silver Tribal Necklace": "चांदी का जनजातीय हार",
  "Lac Bangles Set": "लाख की चूड़ियों का सेट",
  "Beaded Statement Choker": "मोतियों वाला चोकर",
  "Handcrafted Brass Anklet": "हस्तनिर्मित पीतल की पायल",
  "Oxidized Jhumka Earrings": "ऑक्सीडाइज्ड झुमका झुमके",
  "Handwoven Kalamkari Stole": "हथकरघा कलमकारी स्टोल",
  "Venkatagiri Handloom Saree": "वेंकटगिरी हथकरघा साड़ी",
  "Pochampally Silk Dupatta": "पोचमपल्ली रेशमी दुपट्टा",
  "Mangalagiri Cotton Fabric": "मंगलगिरी सूती कपड़ा",
  "Pure Cotton Ikkat Saree": "शुद्ध सूती इकत साड़ी",
  "Carved Rosewood Elephant": "नक्काशीदार शीशम का हाथी",
  "Wooden Spice Box": "लकड़ी का मसाला डिब्बा",
  "Hand-Carved Wall Panel": "हाथ से नक्काशीदार दीवार पैनल",
  "Lacquered Wooden Bangle Box": "लाख की लकड़ी का चूड़ी डिब्बा",
  "Etikoppaka Wooden Toy Set": "एतिकाप्पका लकड़ी के खिलौने का सेट",
  "Kalamkari Wall Hanging": "कलमकारी दीवार पर लटकाने वाला सजावट",
  "Tanjore Painting - Krishna": "तंजौर चित्रकला - कृष्ण",
  "Madhubani Folk Painting": "मधुबनी लोक चित्रकला",
  "Cherial Scroll Painting": "चेरियाल स्क्रॉल चित्रकला",
  "Mythological Pattachitra Scroll": "पौराणिक पट्टचित्र स्क्रॉल",
  "Eco Bamboo Cutlery Set": "इको बांस कटलरी सेट",
  "Bamboo Picnic Tray": "बांस की पिकनिक ट्रे",
  "Woven Bamboo Lamp": "बुना हुआ बांस का लैंप",
  "Bamboo Wall Organizer": "बांस की दीवार आयोजक",
  "Bamboo Storage Basket": "बांस की टोकरी",
  "Gond Tribal Painting": "गोंड आदिवासी चित्रकला",
  "Warli Canvas Art": "वारली कैनवास कला",
  "Dhokra Brass Figurine": "ढोकरा पीतल की मूर्ति",
  "Bastar Iron Sculpture": "बस्तर लोहे की मूर्ति",
  "Tribal Mask Wall Decor": "आदिवासी मुखौटा दीवार सजावट",
  "Brass Tea Light Holder": "पीतल का चाय बत्ती धारक",
  "Hand-Embroidered Cushion Cover": "हाथ से कढ़ाई किया हुआ कुशन कवर",
  "Hand-Painted Ceramic Planter": "हाथ से रंगा हुआ सिरेमिक गमला",
  "Macrame Wall Hanging": "मैक्रेम वॉल हैंगिंग",
  "Jute Floor Rug": "जूट का कालीन",
  "Paper Cuts Heart Shape": "पेपर कट्स दिल का आकार",

  "Authentic handmade silver tribal necklace from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित चांदी का जनजातीय हार। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade beaded statement choker from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित मोतियों वाला चोकर। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade handcrafted brass anklet from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित पीतल की पायल। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade oxidized jhumka earrings from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित ऑक्सीडाइज्ड झुमका झुमके। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade venkatagiri handloom saree from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित वेंकटगिरी हथकरघा साड़ी। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade hand-carved wall panel from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित हाथ से नक्काशीदार दीवार पैनल। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade lacquered wooden bangle box from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित लाख की लकड़ी का चूड़ी डिब्बा। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade lac bangles set from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित लाख की चूड़ियों का सेट। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade eco bamboo cutlery set from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित इको बांस कटलरी सेट। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade bamboo picnic tray from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित बांस की पिकनिक ट्रे। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade bamboo storage basket from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित बांस की टोकरी। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade gond tribal painting from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित गोंड आदिवासी चित्रकला। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade warli canvas art from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित वारली कैनवास कला। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade dhokra brass figurine from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित ढोकरा पीतल की मूर्ति। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade woven bamboo lamp from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित बुना हुआ बांस का लैंप। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade hand-embroidered cushion cover from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित हाथ से कढ़ाई किया हुआ कुशन कवर। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade tanjore painting - krishna from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित तंजौर चित्रकला - कृष्ण। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade mythological pattachitra scroll from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित पौराणिक पट्टचित्र स्क्रॉल। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade cherial scroll painting from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित चेरियाल स्क्रॉल चित्रकला। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade kalamkari wall hanging from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित कलमकारी दीवार पर लटकाने वाला सजावट। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",
  "Authentic handmade tribal mask wall decor from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "ग्रामीण आंध्र प्रदेश से प्रामाणिक हस्तनिर्मित आदिवासी मुखौटा दीवार सजावट। उपहार देने या अपने घर को सजाने के लिए बिल्कुल सही।",

  "Lovingly created by skilled artisans, this lac bangles set celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, लाख की चूड़ियों का यह सेट भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this handcrafted brass anklet celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह हस्तनिर्मित पीतल की पायल भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this handwoven kalamkari stole celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह हाथ से बुना हुआ कलमकारी स्टोल भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this mangalagiri cotton fabric celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह मंगलगिरी सूती कपड़ा भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this carved rosewood elephant celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह नक्काशीदार शीशम का हाथी भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this wooden spice box celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह लकड़ी का मसाला डिब्बा भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this etikoppaka wooden toy set celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह एतिकाप्पका लकड़ी के खिलौने का सेट भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this kalamkari wall hanging celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह कलमकारी दीवार पर लटकाने वाला सजावट भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this madhubani folk painting celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह मधुबनी लोक चित्रकला भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this cherial scroll painting celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह चेरियाल स्क्रॉल चित्रकला भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this silver tribal necklace celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह चांदी का जनजातीय हार भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this bamboo storage basket celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह बांस की टोकरी भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this beaded statement choker celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह मोतियों वाला चोकर भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this bamboo picnic tray celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह बांस की पिकनिक ट्रे भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this bamboo wall organizer celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह बांस की दीवार आयोजक भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this brass tea light holder celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह पीतल का चाय बत्ती धारक भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this macrame wall hanging celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह मैक्रेम वॉल हैंगिंग भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this mythological pattachitra scroll celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह पौराणिक पट्टचित्र स्क्रॉल भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this oxidized jhumka earrings celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह ऑक्सीडाइज्ड झुमका झुमके भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this bastar iron sculpture celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह बस्तर लोहे की मूर्ति भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this tribal mask wall decor celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह आदिवासी मुखौटा दीवार सजावट भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this warli canvas art celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह वारली कैनवास कला भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",
  "Lovingly created by skilled artisans, this gond tribal painting celebrates Indian heritage craftsmanship.":
    "कुशल कलाकारों द्वारा प्यार से बनाया गया, यह गोंड आदिवासी चित्रकला भारतीय विरासत शिल्प कौशल का जश्न मनाता है।",

  "A beautifully crafted pochampally silk dupatta made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर पोचमपल्ली रेशमी दुपट्टा। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted pure cotton ikkat saree made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर शुद्ध सूती इकत साड़ी। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted tanjore painting - krishna made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर तंजौर चित्रकला - कृष्ण। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted mythological pattachitra scroll made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर पौराणिक पट्टचित्र स्क्रॉल। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted etikoppaka wooden toy set made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर एतिकाप्पका लकड़ी के खिलौने का सेट। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted lacquered wooden bangle box made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर लाख की लकड़ी का चूड़ी डिब्बा। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted wooden spice box made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर लकड़ी का मसाला डिब्बा। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted oxidized jhumka earrings made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर ऑक्सीडाइज्ड झुमका झुमके। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted woven bamboo lamp made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर बुना हुआ बांस का लैंप। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted bamboo wall organizer made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर बांस की दीवार आयोजक। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted silver tribal necklace made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर चांदी का जनजातीय हार। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted dhokra brass figurine made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर ढोकरा पीतल की मूर्ति। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted bamboo storage basket made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर बांस की टोकरी। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted lac bangles set made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया लाख की चूड़ियों का एक सुंदर सेट। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted eco bamboo cutlery set made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर इको बांस कटलरी सेट। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted hand-painted ceramic planter made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर हाथ से रंगा हुआ सिरेमिक गमला। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted jute floor rug made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर जूट का कालीन। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted handcrafted brass anklet made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर हस्तनिर्मित पीतल की पायल। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted cherial scroll painting made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाया गया एक सुंदर चेरियाल स्क्रॉल चित्रकला। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted madhubani folk painting made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर मधुबनी लोक चित्रकला। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted gond tribal painting made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर गोंड आदिवासी चित्रकला। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted bastar iron sculpture made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर बस्तर लोहे की मूर्ति। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted warli canvas art made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर वारली कैनवास कला। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",
  "A beautifully crafted tribal mask wall decor made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "पारंपरिक तकनीकों का उपयोग करके बनाई गई एक सुंदर आदिवासी मुखौटा दीवार सजावट। प्रत्येक टुकड़ा अद्वितीय है, जो इसके निर्माता की आत्मा को वहन करता है।",

  "*Can be available in more then 10 colours  \n*Between 2-3 days order will be ready \n*A set contains 20 pieces":
    "*10 से अधिक रंगों में उपलब्ध हो सकता है\n*2-3 दिनों के भीतर ऑर्डर तैयार हो जाएगा\n*एक सेट में 20 टुकड़े होते हैं",
};

const newTeKeys = {
  // New UI keys
  "404.title": "పేజీ కనుగొనబడలేదు",
  "404.description": "మీరు వెతుకుతున్న పేజీ కనుగొనబడలేదు.",
  "error.title": "ఏదో తప్పు జరిగింది",
  "error.description":
    "ఈ పేజీని లోడ్ చేయడంలో సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి, లేదా హోమ్ పేజీకి వెళ్ళండి.",
  "error.goHome": "హోమ్‌కి వెళ్ళండి",
  "nav.artisanDashboard": "కళాకారుడు డాష్‌బోర్డు",
  "nav.becomeSeller": "అమ్మకందారుడవండి",
  "button.signOut": "సైన్ అవుట్",
  "button.pleaseWait": "దయచేసి వేచి ఉండండి…",
  "onboarding.title": "మీ కళాకారుల దుకాణాన్ని తెరవండి",
  "onboarding.subtitle": "మీ కళ గురించి మాకు చెప్పండి. కస్టమర్లు మీ ప్రొఫైల్‌లో చూసేది ఇదే.",
  "onboarding.address": "చిరునామా (ఐచ్ఛికం)",
  "onboarding.profilePhoto": "ప్రొఫైల్ ఫోటో URL (ఐచ్ఛికం)",
  "onboarding.aboutCraft": "మీ హస్తకళ గురించి",
  "onboarding.bioPlaceholder": "కస్టమర్లకు మీ కథను చెప్పండి…",
  "onboarding.settingUp": "సెటప్ చేస్తున్నారు…",
  "onboarding.shopName": "దుకాణం పేరు",
  "onboarding.craftSpecialty": "హస్తకళ ప్రత్యేకత",
  "onboarding.district": "జిల్లా",
  "onboarding.selectDistrict": "జిల్లాను ఎంచుకోండి",
  "dashboard.productForm.imagesPlaceholder": "లైన్‌కు ఒకటి, లేదా కామాతో వేరు చేయబడినది",
  "dashboard.productForm.imagesHelp":
    "ఇమేజ్ URLను పేస్ట్ చేయండి (ఉదా. Unsplash నుండి). డ్రాగ్ అండ్ డ్రాప్ అప్‌లోడ్ త్వరలో వస్తుంది.",
  "dashboard.productForm.saving": "సేవ్ చేస్తున్నారు…",
  "dashboard.table.actions": "చర్యలు",
  "dashboard.table.product": "ఉత్పత్తి",
  "dashboard.table.price": "ధర",
  "dashboard.table.stock": "స్టాక్",
  "dashboard.table.rating": "రేటింగ్",
  "toast.productDeleted": "ఉత్పత్తి తొలగించబడింది",
  "toast.productAdded": "ఉత్పత్తి జోడించబడింది",
  "toast.productUpdated": "ఉత్పత్తి నవీకరించబడింది",
  "toast.failed": "విఫలమైంది",
  "toast.orderFailed": "ఆర్డర్ విఫలమైంది",
  "button.sending": "పంపుతున్నారు…",
  "shop.results.search": '"{q}" కోసం ఫలితాలు',
  "shop.pagination.info": "పేజీ {page} / {totalPages}",
  "product.byArtisan": "{shopName} ద్వారా",
  "validation.passwordMin": "కనీసం 8 అక్షరాలు ఉండాలి",
  "validation.nameRequired": "పేరు తప్పనిసరి",
  "validation.pinCodeRegex": "6-అంకెల పిన్ కోడ్",
  "toast.subscribeSuccess": "సబ్‌స్క్రయిబ్ చేసినందుకు ధన్యవాదాలు!",
  "footer.handmadeText": "భారతదేశంలో జాగ్రత్తగా చేతితో తయారు చేయబడింది.",
  "order.status.pending": "పెండింగ్",
  "order.status.confirmed": "ధృవీకరించబడింది",
  "order.status.shipped": "షిప్పింగ్ చేయబడింది",
  "order.status.delivered": "డెలివరీ చేయబడింది",
  "order.status.cancelled": "రద్దు చేయబడింది",
  "checkout.donation.label": "చేతివృత్తుల శిక్షణ కార్యక్రమాలకు మద్దతుగా ₹50 రౌండ్ అప్ చేయండి",
  "checkout.donation.summary": "చేతివృత్తుల శిక్షణ మద్దతు",
  "orders.includesDonation": "ఇందులో {amount} మద్దతు సహకారం ఉంది",

  // AP Districts
  "district.Anakapalle.name": "అనకాపల్లి",
  "district.Anakapalle.specialty": "ఏటికొప్పాక లక్క బొమ్మలు",
  "district.Anakapalle.tagline": "సహజ రంగుల లక్క బొమ్మలు మరియు అలంకరణ చెక్క వస్తువులు",
  "district.Anakapalle.description":
    "మెత్తటి చెక్కతో తయారు చేయబడి, గింజలు, లక్క, వేర్లు మరియు ఆకుల నుండి సేకరించిన సహజ రంగులతో రంగులు వేసే చేతితో తయారు చేసిన బొమ్మలకు ప్రసిద్ధి.",
  "district.Visakhapatnam.name": "విశాఖపట్నం",
  "district.Visakhapatnam.specialty": "సింహాచలం రాతి శిల్పాలు & చేనేత",
  "district.Visakhapatnam.tagline": "సాంప్రదాయ రాతి శిల్పాలు మరియు తీరప్రాంత వస్త్రాలు",
  "district.Visakhapatnam.description":
    "నల్ల గ్రానైట్ మరియు స్థానిక సబ్బు రాయితో దేవతా విగ్రహాలను మరియు బొమ్మలను చెక్కే నిపుణులైన శిల్పులకు నిలయం, అలాగే వైవిధ్యమైన తీరప్రాంత పత్తి చేనేత దుస్తులకు ప్రసిద్ధి.",
  "district.Vizianagaram.name": "విజయనగరం",
  "district.Vizianagaram.specialty": "బొబ్బిలి వీణ & జనపనార వస్తువులు",
  "district.Vizianagaram.tagline": "సరస్వతి వీణలు మరియు పర్యావరణ అనుకూల జనపనార ఉత్పత్తులు",
  "district.Vizianagaram.description":
    "ఒకే పనస చెక్క ముక్క నుండి సరస్వతి వీణను చెక్కడం మరియు స్థిరమైన జనపనార హస్తకళలను సృష్టించడం కోసం ప్రపంచవ్యాప్తంగా ప్రసిద్ధి చెందింది.",
  "district.Srikakulam.name": "శ్రీకాకుళం",
  "district.Srikakulam.specialty": "బుడితి ఇత్తడి వస్తువులు & పొందూరు ఖాదీ",
  "district.Srikakulam.tagline": "ఇత్తడి మిశ్రమ లోహ పాత్రలు మరియు చేతితో వడికిన చక్కటి ఖాదీ",
  "district.Srikakulam.description":
    "ప్రత్యేకమైన అద్దం లాంటి ముగింపు కలిగిన బుడితి మిశ్రమ లోహ పాత్రలకు మరియు జాతీయ నాయకులచే ఇష్టపడే పవిత్రమైన పొందూరు ఖాదీ పత్తికి ప్రసిద్ధి.",
  "district.Kakinada.name": "కాకినాడ",
  "district.Kakinada.specialty": "ఉప్పాడ జమ్‌దానీ చీరలు",
  "district.Kakinada.tagline": "అద్భుతమైన చేతితో నేసిన పత్తి మరియు పట్టు చీరలు",
  "district.Kakinada.description":
    "చారిత్రాత్మక జమ్‌దానీ నేత శైలికి ప్రసిద్ధి చెందింది, బంగారం మరియు వెండి జరి తీగలతో తేలికపాటి, పారదర్శకమైన చీరలను ఉత్పత్తి చేస్తుంది.",
  "district.East Godavari.name": "తూర్పు గోదావరి",
  "district.East Godavari.specialty": "మాధవపట్నం చేనేత & కొబ్బరి పీచు వస్తువులు",
  "district.East Godavari.tagline": "సాంప్రదాయ చేనేత మరియు కొబ్బరి చిప్పల కళ",
  "district.East Godavari.description":
    "నాణ్యమైన రోజువారీ వాడకం పత్తి చీరలను మరియు స్థానిక కొబ్బరి పీచు నుండి అలంకరణ గృహ వస్తువులను ఉత్పత్తి చేసే ఒక ప్రధాన చేనేత కేంద్రం.",
  "district.West Godavari.name": "పశ్చిమ గోదాवरी",
  "district.West Godavari.specialty": "నరసాపురం క్రోచెట్ లేస్",
  "district.West Godavari.tagline": "చేతితో అల్లిన క్రోచెట్ లేస్ గృహాలంకరణలు",
  "district.West Godavari.description":
    "వేలాది మంది మహిళలు సున్నితమైన దారాలను ఉపయోగించి అందమైన క్రోచెట్ లేస్‌లు, టేబుల్‌క్లాత్‌లు మరియు దుస్తులను చేతితో అల్లే ప్రపంచ స్థాయి ఎగుమతి కేంద్రం.",
  "district.Krishna.name": "కృష్ణా",
  "district.Krishna.specialty": "కొండపల్లి బొమ్మలు & పెదనా కలంకారి",
  "district.Krishna.tagline":
    "మెత్తటి చెక్క బొమ్మలు మరియు బ్లాక్-ప్రింట్ చేయబడిన వారసత్వ వస్త్రాలు",
  "district.Krishna.description":
    "గ్రామీణ జీవితాన్ని మరియు పురాణాలను ప్రతిబింబించే తెల్ల పొనికి మెత్తటి చెక్క బొమ్మలకు మరియు పెదనా యొక్క సహజ రంగు బ్లాక్-ప్రింట్ కలంకారి వస్త్ర కళకు ప్రసిద్ధి.",
  "district.Guntur.name": "గుంటూరు",
  "district.Guntur.specialty": "మంగళగిరి కాటన్ & చేనేత",
  "district.Guntur.tagline": "నిజాం బోర్డర్లతో మన్నికైన పత్తి చీరలు",
  "district.Guntur.description":
    "విశిష్టమైన బంగారు బోర్డర్లు (నిజాం బోర్డర్) మరియు అధిక సాంద్రత కలిగిన దారాల సంఖ్యతో మంగళగిరి చేనేత పత్తి వస్త్రాలకు ప్రసిద్ధి.",
  "district.Nellore.name": "నెల్లూరు",
  "district.Nellore.specialty": "వెంకటగిరి జరి చీరలు",
  "district.Nellore.tagline": "భారీ బంగారు జరితో రాయల్ చక్కటి కాటన్ మరియు సిల్క్ నేత",
  "district.Nellore.description":
    "17వ శతాబ్దం నుండి ప్యూర్ వెండి మరియు బంగారు జరి పనితో తేలికపాటి, శ్వాసించదగిన చీరలను నేయడానికి ప్రసిద్ధి చెందింది, ఒకప్పుడు రాజకుటుంబీకులచే ఇష్టపడేది.",
  "district.Tirupati.name": "తిరుపతి",
  "district.Tirupati.specialty": "శ్రీకాళహస్తి కలంకారి & చెక్క నక్కాశీ",
  "district.Tirupati.tagline": "కలం ద్వారా గీసిన పౌరాణిక చిత్రాలు మరియు చెక్క శిల్పాలు",
  "district.Tirupati.description":
    "సేంద్రీయ రంగులలో పురాణాలను వర్ణించే కలం ద్వారా గీసిన కలంకారి చిత్రాల పుట్టినస్థలం, అలాగే స్థానిక ఎర్రచందనం నుండి పవిత్రమైన చెక్క చెక్కడాలు.",
  "district.Kurnool.name": "కర్నూలు",
  "district.Kurnool.specialty": "యెమ్మిగనూరు చేనేత & వస్త్రాలు",
  "district.Kurnool.tagline": "అధిక నాణ్యత గల మన్నికైన బెడ్‌షీట్లు మరియు కాటన్ చేనేత వస్త్రాలు",
  "district.Kurnool.description":
    "భారతదేశంలోని పురాతన సహకార నేత కేంద్రాలలో ఒకటి, అత్యంత మన్నికైన బెడ్‌కవర్లు, తువ్వాళ్లు మరియు కాటన్ దుస్తులను ఉత్పత్తి చేస్తుంది.",
  "district.Kadapa.name": "కడప",
  "district.Kadapa.specialty": "మాధవరం పట్టు చీరలు & సున్నపురాయి కళ",
  "district.Kadapa.tagline": "పెళ్ళి పట్టు నేతలు మరియు చెక్కబడిన రాతి నమూనాలు",
  "district.Kadapa.description":
    "పేటు బోర్డర్లతో నేసిన మాధవరం పట్టు చీరలకు మరియు ప్రసిద్ధ స్థానిక సున్నపురాయితో చక్కటి స్మారక చిహ్నాలను చెక్కే రాతి శిల్పులకు ప్రసిద్ధి.",
  "district.Chittoor.name": "చిత్తూరు",
  "district.Chittoor.specialty": "మదనపల్లె పట్టు & టెర్రకోట మట్టి పాత్రలు",
  "district.Chittoor.tagline": "మెరిసే పట్టు వస్త్రాలు మరియు సేంద్రీయ మట్టి పాత్రలు",
  "district.Chittoor.description":
    "ప్రీమియం మల్బరీ పట్టు నేతకు మరియు ప్రాచీన పద్ధతులను ఉపయోగించి గ్రామ కుమ్మరులచే తయారు చేయబడిన సాంప్రదాయ నలుపు మరియు ఎరుపు మట్టి పాత్రల కేంద్రం.",
  "district.Nandyal.name": "నంద్యాల",
  "district.Nandyal.specialty": "అహోబిలం తోలుబొమ్మలు",
  "district.Nandyal.tagline": "పారదర్శక మేక చర్మంతో చేసిన నీడ బొమ్మలు",
  "district.Nandyal.description":
    "సాంప్రదాయ నీడ బొమ్మల ప్రదర్శన (తోలుబొమ్మలాట)లో ఉపయోగించే పారదర్శక, రంగురంగుల తోలుబొమ్మల తయారీకి ప్రసిద్ధి చెందింది.",
  "district.Bapatla.name": "బాపట్ల",
  "district.Bapatla.specialty": "చీరాల చేనేత",
  "district.Bapatla.tagline": "రియల్ మద్రాస్ కర్చీఫ్‌లు మరియు టై-అండ్-డై నేత",
  "district.Bapatla.description":
    "డబుల్-ఇక్కత్ టై-అండ్-డై వస్త్రాలకు మరియు శతాబ్దాలుగా ప్రపంచవ్యాప్తంగా ఎగుమతి చేయబడిన చారిత్రాత్మక రియల్ మద్రాస్ కర్చీఫ్ నేతలకు ప్రసిద్ధి.",
  "district.Eluru.name": "ఏలూరు",
  "district.Eluru.specialty": "తోలుబొమ్మలాట & ఉన్ని తివాచీలు",
  "district.Eluru.tagline": "పర్యావరణ అనుకూల ఉన్ని తివాచీలు మరియు పెయింట్ తోలు వస్తువులు",
  "district.Eluru.description":
    "ఇండో-పర్షియన్ శైలి చేతితో అల్లిన ఉన్ని తివాచీలకు మరియు సాంప్రదాయ చేతితో పెయింట్ చేయబడిన తోలు అలంకరణ వస్తువులకు ప్రసిద్ధి చెందింది.",
  "district.Palnadu.name": "పల్నాడు",
  "district.Palnadu.specialty": "దాచేపల్లి రాతి హస్తకళ",
  "district.Palnadu.tagline": "చేతితో చెక్కబడిన రాతి వస్తువులు మరియు వంట పాత్రలు",
  "district.Palnadu.description":
    "స్థానిక అవక్షేపణ రాయి నుండి రోజువారీ ఉపయోగించే సాంప్రదాయ రాతి గ్రైండర్లు, రోళ్లు మరియు అలంకరణ బొమ్మలను చెక్కడానికి ప్రసిద్ధి చెందింది.",
  "district.Annamayya.name": "అన్నమయ్య",
  "district.Annamayya.specialty": "ఇత్తడి పాత్రలు & పట్టు నేత",
  "district.Annamayya.tagline": "పోత ఇత్తడి పూజా వస్తువులు మరియు పట్టు వస్త్రాలు",
  "district.Annamayya.description":
    "సాంప్రదాయ డిజైన్లలో స్థానిక పట్టు చేనేత వస్త్రాలతో పాటు ఇత్తడి దీపాలు మరియు గంటలను తయారు చేసే లోహ పనివారి నిలయం.",
  "district.Sri Sathya Sai.name": "శ్రీ సత్యసాయి",
  "district.Sri Sathya Sai.specialty": "ధర్మవరం పట్టు చీరలు",
  "district.Sri Sathya Sai.tagline": "భారీ పట్టు చీరలు మరియు గొప్ప జరి అంచులు",
  "district.Sri Sathya Sai.description":
    "ఆంధ్రప్రదేశ్ యొక్క 'సిల్క్ సిటీ', డ్యూయల్ షేడ్స్ మరియు గొప్ప బంగారు డిజైన్లతో వెడల్పాటి అంచుల వివాహ పట్టు చీరలను నేయడానికి ప్రసిద్ధి చెందింది.",
  "district.Alluri Sitharama Raju.name": "అల్లూరి సీతారామరాజు",
  "district.Alluri Sitharama Raju.specialty": "అరకు గిరిజన వెదురు & చిత్రకళ",
  "district.Alluri Sitharama Raju.tagline": "అడవి వెదురు నిల్వ బుట్టలు మరియు గిరిజన చిత్రాలు",
  "district.Alluri Sitharama Raju.description":
    "చేతితో అల్లిన వెదురు బుట్టలు, అలంకరణ విండ్-చైమ్స్ మరియు గిరిజన జానపదాలను వర్ణించే రంగురంగుల పెయింటింగ్స్‌తో అరకు గిరిజన వారసత్వాన్ని ప్రదర్శిస్తోంది.",

  // Categories
  Pottery: "మట్టి పాత్రలు",
  Handloom: "చేనేత",
  Paintings: "చిత్రలేఖనాలు",
  "Wooden Crafts": "చెక్క కళాఖండాలు",
  "Bamboo Crafts": "వెదురు వస్తువులు",
  "Tribal Art": "గిరిజన కళ",
  Jewelry: "ఆభరణాలు",
  "Home Decor": "ఇంటి అలంకరణ",
  "Hand-thrown terracotta and stoneware": "చేతితో తయారు చేసిన టెర్రకోట మరియు మట్టి పాత్రలు",
  "Authentic handwoven textiles": "అసలైన చేనేత వస్త్రాలు",
  "Traditional folk and tribal paintings": "సాంప్రదాయ జానపద మరియు గిరిజన చిత్రాలు",
  "Carved wooden art and decor": "చెక్కబడిన చెక్క కళ మరియు అలంకరణ",
  "Eco-friendly bamboo creations": "పర్యావరణ అనుకూల వెదురు సృష్టి",
  "Heritage tribal artwork": "సాంప్రదాయ గిరిజన కళాఖండాలు",
  "Handcrafted ethnic jewelry": "చేతితో చేసిన సాంప్రదాయ ఆభరణాలు",
  "Artisanal home accents": "చేతితో చేసిన గృహాలంకరణలు",

  // Specialties
  pottery: "మట్టి పాత్రలు",
  Crafts: "హస్తకళలు",

  // Seeded Artisan Specialties & Bios
  Jewelry: "ఆభరణాలు",
  "Wooden Crafts": "చెక్క వస్తువులు",
  "Bamboo Crafts": "వెదురు వస్తువులు",
  "Tribal Art": "గిరిజన కళ",
  "Home Decor": "ఇంటి అలంకరణ",
  "Third-generation artisan preserving ancestral techniques passed down through the family.":
    "కుటుంబం ద్వారా అందించబడిన పూర్వీకుల పద్ధతులను సంరక్షిస్తున్న మూడవ తరం కళాకారుడు.",
  "Award-winning artisan recognized by the state handicrafts board.":
    "రాష్ట్ర హస్తకళల బోర్డు ద్వారా గుర్తింపు పొందిన అవార్డు గ్రహీత కళాకారుడు.",
  "A women-led cooperative dedicated to empowering local craft communities.":
    "స్థానిక హస్తకళా సంఘాలను शक्तिవంతం చేయడానికి అంకితమైన మహిళా నేతృత్వంలోని సహకార సంస్థ.",
  "Reviving forgotten village crafts and training young apprentices.":
    "మరచిపోయిన గ్రామ కళలను పునరుద్ధరించడం మరియు యువ అప్రెంటిస్‌లకు శిక్షణ ఇవ్వడం.",
  "Working with natural materials sourced sustainably from local forests.":
    "స్థానిక అడవుల నుండి సేకరించిన పర్యావరణ అనుకూల సహజ పదార్థాలతో పనిచేయడం.",
  "Trained under master craftsmen, blending traditional motifs with contemporary design.":
    "మాస్టర్ హస్తకళాకారుల వద్ద శిక్షణ పొంది, సాంప్రదాయ మోటిఫ్‌లను సమకాలీన డిజైన్‌తో మిళితం చేయడం.",
  "new generation pottery available": "కొత్త తరం మట్టి పాత్రలు అందుబాటులో ఉన్నాయి",
  "Only hand made crafts with latest ideas on birthday, anniversary, special days":
    "పుట్టినరోజు, వార్షికోత్సవం, ప్రత్యేక రోజులలో సరికొత్త ఆలోచనలతో చేతితో చేసిన వస్తువులు మాత్రమే",

  // Seeded Product Names & Descriptions
  "Silver Tribal Necklace": "వెండి గిరిజన హారం",
  "Lac Bangles Set": "లాక్ గాజుల సెట్",
  "Beaded Statement Choker": "పూసల చోకర్ నెక్లెస్",
  "Handcrafted Brass Anklet": "చేతితో చేసిన ఇత్తడి పట్టీలు",
  "Oxidized Jhumka Earrings": "ఆక్సిడైజ్డ్ జుమ్కా కమ్మలు",
  "Handwoven Kalamkari Stole": "చేనేత కలంకారి స్టోల్",
  "Venkatagiri Handloom Saree": "వెంకటగిరి చేనేత చీర",
  "Pochampally Silk Dupatta": "పోచంపల్లి పట్టు దుపట్టా",
  "Mangalagiri Cotton Fabric": "మంగళగిరి కాటన్ వస్త్రం",
  "Pure Cotton Ikkat Saree": "ప్యూర్ కాటన్ ఇక్కత్ చీర",
  "Carved Rosewood Elephant": "చెక్కబడిన రోజ్‌వుడ్ ఏనుగు",
  "Wooden Spice Box": "చెక్క మసాలా డబ్బా",
  "Hand-Carved Wall Panel": "చేతితో చెక్కబడిన గోడ ప్యానెల్",
  "Lacquered Wooden Bangle Box": "లక్క పూసిన చెక్క గాజుల పెట్టె",
  "Etikoppaka Wooden Toy Set": "ఏటికొప్పాక చెక్క బొమ్మల సెట్",
  "Kalamkari Wall Hanging": "కలంకారి వాల్ హ్యాంగింగ్",
  "Tanjore Painting - Krishna": "తంజావూరు పెయింటింగ్ - కృష్ణ",
  "Madhubani Folk Painting": "మధుబని జానపద పెయింటింగ్",
  "Cherial Scroll Painting": "చేర్యాల స్క్రోల్ పెయింటింగ్",
  "Mythological Pattachitra Scroll": "పౌరాణిక పట్టచిత్ర స్క్రోల్",
  "Eco Bamboo Cutlery Set": "ఇకో వెదురు కత్తులు స్పూన్ల సెట్",
  "Bamboo Picnic Tray": "వెదురు పిక్నిక్ ట్రే",
  "Woven Bamboo Lamp": "అల్లిన వెదురు దీపం",
  "Bamboo Wall Organizer": "వెదురు గోడ ఆర్గనైజర్",
  "Bamboo Storage Basket": "వెదురు నిల్వ బుట్ట",
  "Gond Tribal Painting": "గోండ్ గిరిజన పెయింటింగ్",
  "Warli Canvas Art": "వార్లీ కాన్వాస్ ఆర్ట్",
  "Dhokra Brass Figurine": "ధోక్రా ఇత్తడి విగ్రహం",
  "Bastar Iron Sculpture": "బస్తర్ ఇనుప శిల్పం",
  "Tribal Mask Wall Decor": "గిరిజన ముసుగు గోడ అలంకరణ",
  "Brass Tea Light Holder": "ఇత్తడి టీ లైట్ హోల్డర్",
  "Hand-Embroidered Cushion Cover": "చేతితో ఎంబ్రాయిడరీ చేసిన కుషన్ కవర్",
  "Hand-Painted Ceramic Planter": "చేతితో పెయింట్ చేసిన సిరామిక్ కుండ",
  "Macrame Wall Hanging": "మాక్రామ్ వాల్ హ్యాంగింగ్",
  "Jute Floor Rug": "జనపనార రగ్గు",
  "Paper Cuts Heart Shape": "పేపర్ కట్ హార్ట్ షేప్",

  "Authentic handmade silver tribal necklace from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన వెండి గిరిజన హారం. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade beaded statement choker from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన పూసల చోకర్ నెక్లెస్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade handcrafted brass anklet from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన ఇత్తడి పట్టీలు. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade oxidized jhumka earrings from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన ఆక్సిడైజ్డ్ జుమ్కా కమ్మలు. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade venkatagiri handloom saree from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన వెంకటగిరి చేనేత చీర. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade hand-carved wall panel from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన గోడ ప్యానెల్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade lacquered wooden bangle box from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన లక్క పూసిన చెక్క గాజుల పెట్టె. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade lac bangles set from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన లాక్ గాజుల సెట్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade eco bamboo cutlery set from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన ఇకో వెదురు కత్తులు స్పూన్ల సెట్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade bamboo picnic tray from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన వెదురు పిక్నిక్ ట్రే. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade bamboo storage basket from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన వెదురు నిల్వ బుట్ట. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade gond tribal painting from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన గోండ్ గిరిజన పెయింటింగ్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade warli canvas art from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన వార్లీ కాన్వాస్ ఆర్ట్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade dhokra brass figurine from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన ధోక్రా ఇత్తడి విగ్రహం. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade woven bamboo lamp from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన అల్లిన వెదురు దీపం. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade hand-embroidered cushion cover from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన చేతితో ఎంబ్రాయిడరీ చేసిన కుషన్ కవర్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade tanjore painting - krishna from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన తంజావూరు పెయింటింగ్ - కృష్ణ. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade mythological pattachitra scroll from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన పౌరాణిక పట్టచిత్ర స్క్రోల్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade cherial scroll painting from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన చేర్యాల స్క్రోల్ పెయింటింగ్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade kalamkari wall hanging from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన కలంకారి వాల్ హ్యాంగింగ్. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",
  "Authentic handmade tribal mask wall decor from rural Andhra Pradesh. Perfect for gifting or adorning your home.":
    "గ్రామీణ ఆంధ్రప్రదేశ్ నుండి ప్రామాణికమైన చేతితో తయారు చేసిన గిరిజన ముసుగు గోడ అలంకరణ. బహుమతిగా ఇవ్వడానికి లేదా మీ ఇంటిని అలంకరించడానికి సరైనది.",

  "Lovingly created by skilled artisans, this lac bangles set celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ లాక్ గాజుల సెట్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this handcrafted brass anklet celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ చేతితో చేసిన ఇత్తడి పట్టీలు భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this handwoven kalamkari stole celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ చేనేత కలంకారి స్టోల్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this mangalagiri cotton fabric celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ మంగళగిరి కాటన్ వస్త్రం భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this carved rosewood elephant celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ చెక్కబడిన రోజ్‌వుడ్ ఏనుగు భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this wooden spice box celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ చెక్క మసాలా డబ్బా భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this etikoppaka wooden toy set celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ ఏటికొప్పాక చెక్క బొమ్మల సెట్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this kalamkari wall hanging celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ కలంకారి వాల్ హ్యాంగింగ్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this madhubani folk painting celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ మధుబని జానపద పెయింటింగ్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this cherial scroll painting celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ చేర్యాల స్క్రోల్ పెయింటింగ్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this silver tribal necklace celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ వెండి గిరిజన హారం భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this bamboo storage basket celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ వెదురు నిల్వ బుట్ట భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this beaded statement choker celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ పూసల చోకర్ నెక్లెస్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this bamboo picnic tray celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ వెదురు పిక్నిక్ ట్రే భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this bamboo wall organizer celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ వెదురు గోడ ఆర్గనైజర్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this brass tea light holder celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ ఇత్తడి టీ లైట్ హోల్డర్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this macrame wall hanging celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ మాక్రామ్ వాల్ హ్యాంగింగ్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this mythological pattachitra scroll celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ పౌరాణిక పట్టచిత్ర స్క్రోల్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this oxidized jhumka earrings celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ ఆక్సిడైజ్డ్ జుమ్కా కమ్మలు భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this bastar iron sculpture celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ బస్తర్ ఇనుప శిల్పం భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this tribal mask wall decor celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ గిరిజన ముసుగు గోడ అలంకరణ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this warli canvas art celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ వార్లీ కాన్వాస్ ఆర్ట్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",
  "Lovingly created by skilled artisans, this gond tribal painting celebrates Indian heritage craftsmanship.":
    "నైపుణ్యం కలిగిన కళాకారులచే ప్రేమతో సృష్టించబడిన ఈ గోండ్ గిరిజన పెయింటింగ్ భారతీయ వారసత్వ హస్తకళను జరుపుకుంటుంది.",

  "A beautifully crafted pochampally silk dupatta made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన పోచంపల్లి పట్టు దుపట్టా. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted pure cotton ikkat saree made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన ప్యూర్ కాటన్ ఇక్కత్ చీర. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted tanjore painting - krishna made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన తంజావూరు పెయింటింగ్ - కృష్ణ. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted mythological pattachitra scroll made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన పౌరాణిక పట్టచిత్ర స్క్రోల్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted etikoppaka wooden toy set made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన ఏటికొప్పాక చెక్క బొమ్మల సెట్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted lacquered wooden bangle box made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన లక్క పూసిన చెక్క గాజుల పెట్టె. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted wooden spice box made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన చెక్క మసాలా డబ్బా. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted oxidized jhumka earrings made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన ఆక్సిడైజ్డ్ జుమ్కా కమ్మలు. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted woven bamboo lamp made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన అల్లిన వెదురు దీపం. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted bamboo wall organizer made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన వెదురు గోడ ఆర్గనైజర్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted silver tribal necklace made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన వెండి గిరిజన హారం. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted dhokra brass figurine made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన ధోక్రా ఇత్తడి విగ్రహం. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted bamboo storage basket made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన వెదురు నిల్వ బుట్ట. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted lac bangles set made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన లాక్ గాజుల సెట్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted eco bamboo cutlery set made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన ఇకో వెదురు కత్తులు స్పూన్ల సెట్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted hand-painted ceramic planter made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన చేతితో పెయింట్ చేసిన సిరామిక్ కుండ. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted jute floor rug made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన జనపనార రగ్గు. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted handcrafted brass anklet made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన చేతితో చేసిన ఇత్తడి పట్టీలు. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted cherial scroll painting made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన చేర్యాల స్క్రోల్ పెయింటింగ్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted madhubani folk painting made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన మధుబని జానపద పెయింటింగ్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted gond tribal painting made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన గోండ్ గిరిజన పెయింటింగ్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted bastar iron sculpture made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన బస్తర్ ఇనుప శిల్పం. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted warli canvas art made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన వార్లీ కాన్వాస్ ఆర్ట్. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",
  "A beautifully crafted tribal mask wall decor made using traditional techniques. Each piece is unique, carrying the soul of its maker.":
    "సాంప్రదాయ పద్ధతులను ఉపయోగించి అందంగా రూపొందించబడిన గిరిజన ముసుగు గోడ అలంకరణ. ప్రతి ముక్క ప్రత్యేకమైనది, దాని తయారీదారు యొక్క ఆత్మను కలిగి ఉంటుంది.",

  "*Can be available in more then 10 colours  \n*Between 2-3 days order will be ready \n*A set contains 20 pieces":
    "*10 కంటే ఎక్కువ రంగులలో లభించవచ్చు\n*2-3 రోజులలో ఆర్డర్ సిద్ధంగా ఉంటుంది\n*ఒక సెట్‌లో 20 ముక్కలు ఉంటాయి",
};

function readLocaleFile(filePath) {
  const fileContent = fs.readFileSync(filePath, "utf-8");
  // Extract keys and values inside the object literal const en/hi/te = { ... }
  const match = fileContent.match(/const\s+(en|hi|te)\s*=\s*(\{[\s\S]+?\});/);
  if (!match) {
    throw new Error(`Could not parse object in ${filePath}`);
  }
  const varName = match[1];
  const objText = match[2];
  // Parse object via safe eval or json-like parsing. Since it's key-value lines:
  // e.g. "key": "value",
  const dict = {};
  const lines = objText.split("\n");
  for (const line of lines) {
    const keyMatch = line.match(/^\s*["'](.+?)["']\s*:\s*["']([\s\S]*?)["']\s*,\s*$/);
    if (keyMatch) {
      dict[keyMatch[1]] = keyMatch[2];
    } else {
      // Handle multilines or fallback. The existing dictionaries are simple key: "value", lines
      const complexMatch = line.match(/^\s*["'](.+?)["']\s*:\s*`([\s\S]*?)`\s*,\s*$/);
      if (complexMatch) {
        dict[complexMatch[1]] = complexMatch[2];
      }
    }
  }
  return { varName, dict };
}

function writeLocaleFile(filePath, varName, mergedDict) {
  let content = `const ${varName} = {\n`;
  for (const [k, v] of Object.entries(mergedDict)) {
    // Escape quotes and backslashes if needed, but since it's normal strings:
    const escapedValue = v.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
    content += `    "${k}": "${escapedValue}",\n`;
  }
  content += `};\n\nexport default ${varName};\n`;
  fs.writeFileSync(filePath, content, "utf-8");
}

const localesDir = path.join(__dirname, "src", "locales");
const enPath = path.join(localesDir, "en", "index.ts");
const hiPath = path.join(localesDir, "hi", "index.ts");
const tePath = path.join(localesDir, "te", "index.ts");

try {
  const enData = readLocaleFile(enPath);
  const hiData = readLocaleFile(hiPath);
  const teData = readLocaleFile(tePath);

  const mergedEn = { ...enData.dict, ...newEnKeys };
  const mergedHi = { ...hiData.dict, ...newHiKeys };
  const mergedTe = { ...teData.dict, ...newTeKeys };

  writeLocaleFile(enPath, "en", mergedEn);
  writeLocaleFile(hiPath, "hi", mergedHi);
  writeLocaleFile(tePath, "te", mergedTe);

  console.log("Locales files successfully updated with all translations!");
} catch (e) {
  console.error("Error updating locales files: ", e);
}
