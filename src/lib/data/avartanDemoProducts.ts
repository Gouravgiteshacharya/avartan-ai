export type ProductSegment =
  | "Fashion & Apparel"
  | "Footwear"
  | "Beauty & Personal Care"
  | "Electronics & Gadgets"
  | "Home & Kitchen"
  | "Fitness & Sports"
  | "Bags & Travel"
  | "Accessories & Jewellery"
  | "Baby & Kids"
  | "Stationery & Office";

export type MarketplacePlatform =
  | "Amazon"
  | "Flipkart"
  | "Myntra"
  | "Nykaa"
  | "Meesho"
  | "Shopify"
  | "Brand Website"
  | "Instagram Store";

export type SignalSource =
  | "Product Page Reviews"
  | "Marketplace Q&A"
  | "Competitor Listings"
  | "Reddit"
  | "X"
  | "Instagram"
  | "YouTube Comments"
  | "Blogs & Forums"
  | "LinkedIn"
  | "Public Web";

export type SignalSentiment = "Positive" | "Negative" | "Mixed" | "Neutral";
export type DiscoveryStatus = "Found" | "Limited" | "Simulated" | "Unavailable";

export interface ExtractedProductProfile {
  extractionConfidence: number;
  extractedFrom: string[];
  productNameFound: boolean;
  brandNameFound: boolean;
  categoryFound: boolean;
  descriptionFound: boolean;
  reviewsFound: boolean;
  editableFields: string[];
  extractionNote: string;
}

export interface SourceDiscoveryItem {
  source: SignalSource;
  status: DiscoveryStatus;
  signalsFound: number;
  summary: string;
}

export interface ReviewSignal {
  id: string;
  source: SignalSource;
  sentiment: SignalSentiment;
  theme: string;
  signalText: string;
  rating?: number;
  frequency: number;
  impactOnListing: string;
}

export interface SocialSignal {
  id: string;
  source: SignalSource;
  sentiment: SignalSentiment;
  topic: string;
  signalText: string;
  relevanceScore: number;
  suggestedUse: string;
}

export interface CompetitorProduct {
  id: string;
  competitorBrand: string;
  competitorProductName: string;
  price: number;
  rating: number;
  reviewCount: number;
  positioning: string;
  strengths: string[];
  weaknesses: string[];
  highlightedFeatures: string[];
  missedOpportunities: string[];
}

export interface MarketGap {
  id: string;
  gapTitle: string;
  gapDescription: string;
  customerNeed: string;
  competitorWeakness: string;
  sellerOpportunity: string;
  priority: "High" | "Medium" | "Low";
}

export interface ListingGap {
  id: string;
  currentListingIssue: string;
  evidenceSignal: string;
  whyItMatters: string;
  recommendedFix: string;
}

export interface CustomerLanguageInsight {
  phrase: string;
  frequency: number;
  sentiment: SignalSentiment;
  bestUse: string;
}

export interface CategoryFlaw {
  id: string;
  flawTitle: string;
  flawDescription: string;
  affectedBuyerConcern: string;
  howSellerCanAddressIt: string;
}

export interface SellerAdvantage {
  id: string;
  advantageTitle: string;
  reason: string;
  recommendedAction: string;
  expectedImpact: string;
}

export interface GeneratedListing {
  improvedTitle: string;
  shortDescription: string;
  longDescription: string;
  bulletPoints: string[];
  seoKeywords: string[];
  platformSpecificCopy: string;
  socialCommerceCaption: string;
  improvementSummary: string[];
}

export interface AvartanProduct {
  profileType?: "demo" | "temporary";
  intelligenceNote?: string;
  id: string;
  slug: string;
  productUrl: string;
  platform: MarketplacePlatform;
  segment: ProductSegment;
  category: string;
  subcategory: string;
  productName: string;
  brandName: string;
  price: number;
  currency: "INR";
  rating: number;
  reviewCount: number;
  productImage: string;
  currentTitle: string;
  currentDescription: string;
  currentBullets: string[];
  targetCustomer: string;
  tonePreference: string;
  primaryGoal: string;
  extractedProfile: ExtractedProductProfile;
  sourceDiscovery: SourceDiscoveryItem[];
  reviewSignals: ReviewSignal[];
  socialSignals: SocialSignal[];
  competitors: CompetitorProduct[];
  marketGaps: MarketGap[];
  listingGaps: ListingGap[];
  customerLanguage: CustomerLanguageInsight[];
  categoryFlaws: CategoryFlaw[];
  sellerAdvantages: SellerAdvantage[];
  fallbackGeneratedListing: GeneratedListing;
}

type SegmentBlueprint = {
  segment: ProductSegment;
  category: string;
  products: string[];
  subcategories: string[];
  benefit: string;
  material: string;
  audience: string;
  concern: string;
  usage: string;
  platforms: MarketplacePlatform[];
};

const blueprints: SegmentBlueprint[] = [
  {
    segment: "Fashion & Apparel",
    category: "Clothing",
    products: ["Linen Blend Oversized Shirt", "Everyday Ribbed Tee", "Relaxed Cotton Trousers", "Soft Drape Co-ord Set", "Textured Weekend Kurta", "Cloud Knit Cardigan", "Easy Fit Midi Dress", "Tailored Travel Blazer", "Breathable Lounge Set", "Structured Utility Jacket"],
    subcategories: ["Shirts", "T-shirts", "Trousers", "Co-ords", "Kurtas", "Knitwear", "Dresses", "Blazers", "Loungewear", "Jackets"],
    benefit: "breathable, all-day comfort",
    material: "soft-touch natural blend",
    audience: "style-conscious urban shoppers",
    concern: "fit and fabric transparency",
    usage: "workdays, weekends, and travel",
    platforms: ["Myntra", "Amazon"],
  },
  {
    segment: "Footwear",
    category: "Shoes",
    products: ["City Walk Knit Sneakers", "Cushioned Daily Runners", "Minimal Leather Slides", "Flex Sole Training Shoes", "Commuter Loafers", "Trail Ready Sandals", "Cloud Step Flats", "Classic Court Sneakers", "All Day Block Heels", "Weather Guard Boots"],
    subcategories: ["Sneakers", "Running Shoes", "Slides", "Training Shoes", "Loafers", "Sandals", "Flats", "Casual Shoes", "Heels", "Boots"],
    benefit: "supportive step-in comfort",
    material: "lightweight flex-knit construction",
    audience: "active everyday commuters",
    concern: "sizing and long-wear comfort",
    usage: "daily walking and active routines",
    platforms: ["Flipkart", "Myntra"],
  },
  {
    segment: "Beauty & Personal Care",
    category: "Skincare",
    products: ["Barrier Balance Face Serum", "Dew Drop Gel Moisturizer", "Calm Cloud Cleanser", "Daily Shield Sunscreen", "Overnight Renewal Cream", "Soft Bloom Body Lotion", "Clarifying Scalp Serum", "Velvet Tint Lip Balm", "Bright Start Eye Gel", "Mineral Reset Face Mask"],
    subcategories: ["Face Serum", "Moisturizer", "Cleanser", "Sunscreen", "Night Cream", "Body Care", "Hair Care", "Lip Care", "Eye Care", "Face Mask"],
    benefit: "gentle, visible everyday care",
    material: "dermatologist-reviewed active blend",
    audience: "ingredient-aware beauty shoppers",
    concern: "skin compatibility and realistic results",
    usage: "simple daily care routines",
    platforms: ["Nykaa", "Amazon"],
  },
  {
    segment: "Electronics & Gadgets",
    category: "Consumer Electronics",
    products: ["Pulse Mini Wireless Earbuds", "Arc Desk Charging Hub", "Focus Beam Monitor Light", "Pocket Power 10000 Bank", "Echo Clip Speaker", "Flow Pro Wireless Mouse", "Clear Call USB Microphone", "Snap Stand Phone Mount", "Quiet Type Keyboard", "Orbit Smart Tracker"],
    subcategories: ["Audio", "Chargers", "Lighting", "Power Banks", "Speakers", "Computer Accessories", "Microphones", "Mobile Accessories", "Keyboards", "Smart Devices"],
    benefit: "reliable performance without setup friction",
    material: "durable compact engineering",
    audience: "connected professionals and creators",
    concern: "compatibility and real battery performance",
    usage: "work, travel, and everyday tech setups",
    platforms: ["Amazon", "Flipkart"],
  },
  {
    segment: "Home & Kitchen",
    category: "Home Essentials",
    products: ["Stack Smart Pantry Set", "Even Heat Ceramic Pan", "Brew Ritual Coffee Press", "Fresh Fold Storage Baskets", "Quiet Glow Bedside Lamp", "Prep Easy Chopping Board", "Pure Sip Glass Bottle", "Soft Loom Cushion Pair", "Counter Calm Dish Rack", "Aroma Stone Diffuser"],
    subcategories: ["Storage", "Cookware", "Coffee Tools", "Home Organization", "Lighting", "Kitchen Tools", "Drinkware", "Home Furnishing", "Kitchen Storage", "Home Fragrance"],
    benefit: "less clutter and easier everyday routines",
    material: "food-safe, easy-care materials",
    audience: "design-conscious home makers",
    concern: "dimensions, durability, and maintenance",
    usage: "organized modern homes",
    platforms: ["Amazon", "Meesho"],
  },
  {
    segment: "Fitness & Sports",
    category: "Fitness Equipment",
    products: ["Core Grip Yoga Mat", "Move Strong Resistance Set", "Hydra Pace Sports Bottle", "Form Check Training Bands", "Recovery Roll Massage Kit", "Lift Ready Gym Gloves", "Sprint Light Running Belt", "Balance Pro Exercise Ball", "Active Dry Gym Towel", "Home Fit Dumbbell Pair"],
    subcategories: ["Yoga", "Resistance Training", "Hydration", "Training Accessories", "Recovery", "Gym Accessories", "Running", "Balance Training", "Sports Towels", "Weights"],
    benefit: "confident movement and practical support",
    material: "sweat-ready performance materials",
    audience: "home and gym fitness enthusiasts",
    concern: "grip, durability, and skill suitability",
    usage: "consistent training and recovery",
    platforms: ["Amazon", "Flipkart"],
  },
  {
    segment: "Bags & Travel",
    category: "Travel Gear",
    products: ["Metro Flex Work Backpack", "Weekender Cabin Duffel", "Pocket Order Tech Pouch", "Roam Light Sling Bag", "Pack Neat Organizer Set", "Daily Carry Tote", "Trail Compact Daypack", "Safe Fold Document Wallet", "Transit Pro Laptop Sleeve", "Journey Soft Neck Pillow"],
    subcategories: ["Backpacks", "Duffel Bags", "Organizers", "Sling Bags", "Packing Cubes", "Tote Bags", "Daypacks", "Travel Wallets", "Laptop Bags", "Travel Comfort"],
    benefit: "organized carrying without extra bulk",
    material: "water-resistant woven shell",
    audience: "commuters and frequent travellers",
    concern: "capacity, protection, and pocket layout",
    usage: "commutes, short trips, and flights",
    platforms: ["Amazon", "Shopify"],
  },
  {
    segment: "Accessories & Jewellery",
    category: "Fashion Accessories",
    products: ["Luna Layered Necklace", "Arc Minimal Watch", "Gleam Everyday Hoops", "Weave Classic Belt", "Dune Polarized Sunglasses", "Halo Stack Rings", "Silk Touch Scarf", "Muse Charm Bracelet", "Contour Card Wallet", "Pearl Drop Studs"],
    subcategories: ["Necklaces", "Watches", "Earrings", "Belts", "Sunglasses", "Rings", "Scarves", "Bracelets", "Wallets", "Stud Earrings"],
    benefit: "easy polish for everyday styling",
    material: "skin-friendly, finish-tested materials",
    audience: "modern accessory shoppers",
    concern: "dimensions, finish longevity, and styling",
    usage: "daily outfits and thoughtful gifting",
    platforms: ["Myntra", "Instagram Store"],
  },
  {
    segment: "Baby & Kids",
    category: "Kids Essentials",
    products: ["Little Nest Swaddle Pair", "Tiny Trek First Walker Shoes", "Happy Sip Training Cup", "Play Patch Activity Mat", "Soft Step Cotton Romper", "Mini Meal Suction Bowl", "Dream Cloud Night Light", "Tidy Toy Storage Bin", "Story Time Board Book Set", "Sunny Day Kids Backpack"],
    subcategories: ["Baby Bedding", "Kids Footwear", "Feeding", "Play Mats", "Baby Clothing", "Tableware", "Kids Lighting", "Storage", "Books", "School Bags"],
    benefit: "parent-friendly ease and child-safe comfort",
    material: "tested, gentle everyday materials",
    audience: "careful parents and gift buyers",
    concern: "safety, age suitability, and cleaning",
    usage: "daily routines, play, and learning",
    platforms: ["Amazon", "Meesho"],
  },
  {
    segment: "Stationery & Office",
    category: "Workspace Essentials",
    products: ["Clear Day Undated Planner", "Focus Grid Notebook Set", "Desk Calm Organizer Tray", "Smooth Script Gel Pen Set", "Idea Map Sticky Note Kit", "Ergo Rise Laptop Stand", "File Flow Document Folder", "Quiet Work Desk Mat", "Plan Point Marker Set", "Cable Clear Desk Clips"],
    subcategories: ["Planners", "Notebooks", "Desk Organization", "Pens", "Notes", "Laptop Accessories", "Filing", "Desk Accessories", "Markers", "Cable Management"],
    benefit: "a calmer, more focused workspace",
    material: "durable, thoughtfully finished materials",
    audience: "students, creators, and professionals",
    concern: "dimensions, usability, and lasting quality",
    usage: "planning, study, and focused work",
    platforms: ["Amazon", "Shopify"],
  },
];

const brands = ["North & Loom", "Velora", "Aster Lane", "Morrow Works", "Kindred Form", "Elowen", "Novi House", "Orbito", "Serein Co.", "Tern Studio"];
const competitorBrands = ["Caspian Collective", "Vela Works", "Rove & Root", "Forma House", "Aven Studio", "Nimble North"];
const sources: SignalSource[] = ["Product Page Reviews", "Marketplace Q&A", "Competitor Listings", "Reddit", "X", "Instagram", "YouTube Comments", "Blogs & Forums", "LinkedIn", "Public Web"];

const slugify = (value: string) =>
  value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function makeProduct(blueprint: SegmentBlueprint, productIndex: number, segmentIndex: number): AvartanProduct {
  const productName = blueprint.products[productIndex];
  const slug = slugify(productName);
  const brandName = brands[(productIndex + segmentIndex) % brands.length];
  const seed = segmentIndex * 10 + productIndex + 1;
  const price = 549 + segmentIndex * 130 + productIndex * 175;
  const platform = blueprint.platforms[productIndex % blueprint.platforms.length];
  const rating = Number((4 + ((seed * 7) % 8) / 10).toFixed(1));
  const reviewCount = 86 + seed * 37;
  const adjective = productIndex % 2 === 0 ? "thoughtful" : "refined";

  const reviewSignals: ReviewSignal[] = [
    { id: `${slug}-r1`, source: "Product Page Reviews", sentiment: "Positive", theme: "Comfort", signalText: `Buyers repeatedly describe the ${productName.toLowerCase()} as comfortable enough for ${blueprint.usage}.`, rating: 5, frequency: 74, impactOnListing: `Lead with ${blueprint.benefit} instead of a generic feature claim.` },
    { id: `${slug}-r2`, source: "Product Page Reviews", sentiment: "Positive", theme: "Ease of use", signalText: `Customers value how quickly the product fits into an existing routine.`, rating: 4, frequency: 61, impactOnListing: "Show the product in a realistic daily-use context." },
    { id: `${slug}-r3`, source: "Product Page Reviews", sentiment: "Negative", theme: blueprint.concern, signalText: `Some shoppers wanted clearer information about ${blueprint.concern} before ordering.`, rating: 2, frequency: 39, impactOnListing: `Add specific, scannable guidance on ${blueprint.concern}.` },
    { id: `${slug}-r4`, source: "Marketplace Q&A", sentiment: "Neutral", theme: "Product details", signalText: `The most repeated pre-purchase questions concern exact specifications and what is included.`, frequency: 46, impactOnListing: "Answer high-intent questions in the first three bullets." },
    { id: `${slug}-r5`, source: "Competitor Listings", sentiment: "Mixed", theme: "Claim clarity", signalText: `Competitors use similar broad claims but rarely provide evidence or practical context.`, frequency: 52, impactOnListing: "Pair every major claim with a concrete proof point." },
    { id: `${slug}-r6`, source: "Product Page Reviews", sentiment: "Positive", theme: "Design", signalText: `The clean design and considered finish are frequent reasons customers recommend it.`, rating: 5, frequency: 58, impactOnListing: "Describe design details with customer language, not internal jargon." },
    { id: `${slug}-r7`, source: "Product Page Reviews", sentiment: "Negative", theme: "Expectation setting", signalText: `A smaller group expected dimensions or performance to differ from what arrived.`, rating: 3, frequency: 28, impactOnListing: "Set precise expectations with measurements and use-case limits." },
    { id: `${slug}-r8`, source: "Public Web", sentiment: "Positive", theme: "Value", signalText: `Category conversations reward products that explain long-term value rather than relying on discounts.`, frequency: 43, impactOnListing: "Frame value through durability, versatility, and reduced friction." },
    { id: `${slug}-r9`, source: "Marketplace Q&A", sentiment: "Neutral", theme: "Care and maintenance", signalText: `Shoppers frequently ask how to care for the product and preserve its performance over time.`, frequency: 34, impactOnListing: "Add concise care guidance to reduce uncertainty after purchase." },
    { id: `${slug}-r10`, source: "Competitor Listings", sentiment: "Mixed", theme: "Audience fit", signalText: `Few category listings clearly explain who will get the most value from the product.`, frequency: 48, impactOnListing: `State why the product is especially relevant for ${blueprint.audience}.` },
  ];

  const socialSignals: SocialSignal[] = [
    { id: `${slug}-s1`, source: "Instagram", sentiment: "Positive", topic: "Visual appeal", signalText: `Clean, practical styling performs well for ${blueprint.audience}.`, relevanceScore: 92, suggestedUse: "Use benefit-led visual captions and close-up detail shots." },
    { id: `${slug}-s2`, source: "Reddit", sentiment: "Mixed", topic: "Honest recommendations", signalText: `Shoppers ask for candid trade-offs and real-world use notes before buying.`, relevanceScore: 88, suggestedUse: "Add a clear best-for statement and realistic expectations." },
    { id: `${slug}-s3`, source: "YouTube Comments", sentiment: "Neutral", topic: "Demonstration", signalText: `Viewers want to see setup, scale, and the product used in context.`, relevanceScore: 79, suggestedUse: "Structure copy around a short use scenario." },
    { id: `${slug}-s4`, source: "Blogs & Forums", sentiment: "Positive", topic: "Category education", signalText: `Educational comparisons create more trust than superlative-heavy claims.`, relevanceScore: 76, suggestedUse: "Explain how the construction solves a known category concern." },
    { id: `${slug}-s5`, source: "Public Web", sentiment: "Mixed", topic: "Purchase confidence", signalText: `Shoppers respond best when listings acknowledge common questions before making a recommendation.`, relevanceScore: 82, suggestedUse: "Use transparent decision guidance near the top of the listing." },
  ];

  const competitors: CompetitorProduct[] = Array.from({ length: 3 }, (_, index) => ({
    id: `${slug}-c${index + 1}`,
    competitorBrand: competitorBrands[(seed + index) % competitorBrands.length],
    competitorProductName: `${["Essential", "Signature", "Everyday"][index]} ${blueprint.subcategories[productIndex]}`,
    price: price + (index - 1) * 240,
    rating: Number((4.1 + index * 0.2).toFixed(1)),
    reviewCount: reviewCount + (index + 1) * 143,
    positioning: ["Affordable everyday utility", "Premium material story", "Feature-rich category leader"][index],
    strengths: [["Strong value framing", "Clear photography"], ["Premium visual language", "Material detail"], ["High review volume", "Detailed specifications"]][index],
    weaknesses: [["Generic benefits", "Limited trust detail"], ["Vague everyday use", "High price"], ["Dense copy", "Weak emotional appeal"]][index],
    highlightedFeatures: [blueprint.material, blueprint.benefit, "Easy-care construction"],
    missedOpportunities: ["No clear best-for guidance", `Does not resolve ${blueprint.concern}`, "Little customer language"],
  }));

  const marketGaps: MarketGap[] = [
    { id: `${slug}-g1`, gapTitle: "Proof behind the promise", gapDescription: "Category listings repeat benefits without explaining why buyers should believe them.", customerNeed: "Specific evidence before purchase", competitorWeakness: "Broad, unsupported superlatives", sellerOpportunity: `Connect ${blueprint.material} directly to ${blueprint.benefit}.`, priority: "High" },
    { id: `${slug}-g2`, gapTitle: "Clear best-for guidance", gapDescription: "Buyers struggle to know whether the product suits their context.", customerNeed: `Confidence for ${blueprint.usage}`, competitorWeakness: "One-size-fits-all positioning", sellerOpportunity: `Name ${blueprint.audience} and real use occasions.`, priority: "High" },
    { id: `${slug}-g3`, gapTitle: "Expectation clarity", gapDescription: "Important pre-purchase details are buried or absent.", customerNeed: `Clarity on ${blueprint.concern}`, competitorWeakness: "Specifications lack interpretation", sellerOpportunity: "Turn specifications into simple buyer guidance.", priority: "Medium" },
    { id: `${slug}-g4`, gapTitle: "Customer-led language", gapDescription: "Most listings sound like manufacturers, not customers.", customerNeed: "Natural, credible explanations", competitorWeakness: "Repetitive category jargon", sellerOpportunity: "Use repeated review phrases in headlines and bullets.", priority: productIndex % 3 === 0 ? "High" : "Medium" },
    { id: `${slug}-g5`, gapTitle: "Care confidence", gapDescription: "Competitors rarely explain how to keep the product working or looking its best.", customerNeed: "Simple ownership and maintenance guidance", competitorWeakness: "The customer journey stops at purchase", sellerOpportunity: "Add one practical care note that supports long-term value.", priority: "Low" },
  ];

  const listingGaps: ListingGap[] = [
    { id: `${slug}-lg1`, currentListingIssue: "Title is category-first, not benefit-first", evidenceSignal: "Comfort and ease appear in 74% of positive signals.", whyItMatters: "Customers cannot quickly see the practical difference.", recommendedFix: `Lead with ${blueprint.benefit}.` },
    { id: `${slug}-lg2`, currentListingIssue: "Description lacks a clear audience", evidenceSignal: `${blueprint.audience} show the strongest relevance.`, whyItMatters: "Generic positioning lowers recognition and confidence.", recommendedFix: "Add a best-for sentence near the top." },
    { id: `${slug}-lg3`, currentListingIssue: "Key concern is unanswered", evidenceSignal: `${blueprint.concern} drives repeated questions and lower ratings.`, whyItMatters: "Uncertainty increases hesitation and avoidable returns.", recommendedFix: "Add precise guidance in a dedicated bullet." },
    { id: `${slug}-lg4`, currentListingIssue: "Claims are not supported", evidenceSignal: "Competitor language is broad and interchangeable.", whyItMatters: "Unsupported claims do not build trust.", recommendedFix: `Explain how ${blueprint.material} creates the benefit.` },
  ];

  const customerLanguage: CustomerLanguageInsight[] = [
    { phrase: "comfortable from the first use", frequency: 74, sentiment: "Positive", bestUse: "Hero benefit or first bullet" },
    { phrase: "exactly what I needed", frequency: 57, sentiment: "Positive", bestUse: "Social proof framing" },
    { phrase: "wish the details were clearer", frequency: 39, sentiment: "Negative", bestUse: "FAQ and specifications" },
    { phrase: "easy to use every day", frequency: 61, sentiment: "Positive", bestUse: "Short description" },
    { phrase: "looks even better in person", frequency: 45, sentiment: "Positive", bestUse: "Visual design bullet" },
  ];

  const categoryFlaws: CategoryFlaw[] = [
    { id: `${slug}-f1`, flawTitle: "Generic benefit language", flawDescription: "Listings rely on familiar adjectives that could describe any product.", affectedBuyerConcern: "Trust and differentiation", howSellerCanAddressIt: "Link each benefit to a visible material, design, or use detail." },
    { id: `${slug}-f2`, flawTitle: "Missing decision details", flawDescription: `Guidance around ${blueprint.concern} is often incomplete.`, affectedBuyerConcern: "Purchase confidence", howSellerCanAddressIt: "Surface exact guidance before secondary brand storytelling." },
    { id: `${slug}-f3`, flawTitle: "No real-world context", flawDescription: "Features are listed without showing when they matter.", affectedBuyerConcern: "Relevance to daily life", howSellerCanAddressIt: `Show how the product supports ${blueprint.usage}.` },
  ];

  const sellerAdvantages: SellerAdvantage[] = [
    { id: `${slug}-a1`, advantageTitle: "Translate construction into benefit", reason: `${blueprint.material} supports a credible product story.`, recommendedAction: "Pair material facts with an immediate customer outcome.", expectedImpact: "Higher trust and faster product comprehension" },
    { id: `${slug}-a2`, advantageTitle: "Own the clarity gap", reason: `Competitors do not resolve ${blueprint.concern}.`, recommendedAction: "Add a plain-language decision guide.", expectedImpact: "Lower hesitation and fewer expectation mismatches" },
    { id: `${slug}-a3`, advantageTitle: "Reflect customer vocabulary", reason: "Repeated phrases offer a more natural way to explain value.", recommendedAction: "Use two high-frequency phrases across title and bullets.", expectedImpact: "More relatable, search-aware listing copy" },
  ];

  const bulletPoints = [
    `${blueprint.benefit[0].toUpperCase()}${blueprint.benefit.slice(1)} — designed for ${blueprint.usage}.`,
    `${blueprint.material[0].toUpperCase()}${blueprint.material.slice(1)} brings together comfort, reliability, and an ${adjective} finish.`,
    `Made for ${blueprint.audience}, with practical details that make everyday use feel effortless.`,
    `Clarity before you buy: straightforward guidance on ${blueprint.concern} helps set the right expectation.`,
    "Easy to live with, simple to care for, and versatile enough to earn a regular place in your routine.",
  ];

  return {
    id: `avartan-${String(seed).padStart(3, "0")}`,
    slug,
    productUrl: `https://demo.avartan.ai/products/${slug}`,
    platform,
    segment: blueprint.segment,
    category: blueprint.category,
    subcategory: blueprint.subcategories[productIndex],
    productName,
    brandName,
    price,
    currency: "INR",
    rating,
    reviewCount,
    productImage: `https://placehold.co/720x720/F1EDE4/172033?text=${encodeURIComponent(productName)}`,
    currentTitle: `${brandName} ${productName} | New Collection`,
    currentDescription: `${productName} by ${brandName}. A quality product with a stylish design and useful features. Suitable for everyday use.`,
    currentBullets: ["Premium quality", "Stylish design", "Easy to use", "Great value"],
    targetCustomer: blueprint.audience,
    tonePreference: "Premium",
    primaryGoal: "More conversion",
    extractedProfile: {
      extractionConfidence: 91 - (productIndex % 4),
      extractedFrom: ["Product URL", "Listing metadata", "Simulated review corpus"],
      productNameFound: true,
      brandNameFound: true,
      categoryFound: true,
      descriptionFound: true,
      reviewsFound: true,
      editableFields: ["Product name", "Brand name", "Category", "Description", "Target customer", "Tone"],
      extractionNote: "Demo profile assembled from simulated marketplace listing and review signals.",
    },
    sourceDiscovery: sources.map((source, index) => ({
      source,
      status: index < 3 ? "Found" : index === 8 ? "Limited" : "Simulated",
      signalsFound: index === 8 ? 4 + productIndex : 18 + ((seed * (index + 3)) % 64),
      summary: `${source} ${index < 3 ? "reveals high-intent product and category patterns" : "adds contextual language and buyer expectations"} for this listing.`,
    })),
    reviewSignals,
    socialSignals,
    competitors,
    marketGaps,
    listingGaps,
    customerLanguage,
    categoryFlaws,
    sellerAdvantages,
    fallbackGeneratedListing: {
      improvedTitle: `${brandName} ${productName} — ${blueprint.benefit} for ${blueprint.usage}`,
      shortDescription: `Designed for ${blueprint.audience}, the ${productName} combines ${blueprint.material} with the practical clarity buyers want before they choose.`,
      longDescription: `Meet the ${productName}: a more thoughtful answer to ${blueprint.usage}. Its ${blueprint.material} is designed to deliver ${blueprint.benefit}, while clear product guidance helps you choose with confidence. Every detail is shaped around what customers repeatedly ask for — easy everyday use, dependable quality, and fewer surprises after delivery. For ${blueprint.audience}, it is a practical upgrade that feels considered from the first use.`,
      bulletPoints,
      seoKeywords: [slug.replace(/-/g, " "), blueprint.subcategories[productIndex].toLowerCase(), `${blueprint.benefit} product`, `best ${blueprint.subcategories[productIndex].toLowerCase()}`, blueprint.segment.toLowerCase()],
      platformSpecificCopy: `${productName} with ${blueprint.benefit}. Built from ${blueprint.material} and designed for ${blueprint.usage}. Clear details, reliable everyday performance, and a finish customers describe as easy to love.`,
      socialCommerceCaption: `Your routine, made a little easier. Meet the ${productName} — ${blueprint.benefit}, thoughtful details, and none of the guesswork. #EverydayBetter #AvartanFinds`,
      improvementSummary: [
        "Leads with the highest-frequency customer benefit",
        `Resolves buyer uncertainty around ${blueprint.concern}`,
        "Names the target customer and real use occasions",
        "Connects product construction to a credible outcome",
      ],
    },
  };
}

export const avartanDemoProducts: AvartanProduct[] = blueprints.flatMap((blueprint, segmentIndex) =>
  blueprint.products.map((_, productIndex) => makeProduct(blueprint, productIndex, segmentIndex)),
);

export const productSegments: ProductSegment[] = blueprints.map(({ segment }) => segment);

export const getDemoProductByUrl = (url: string) =>
  avartanDemoProducts.find((product) => product.productUrl.toLowerCase() === url.trim().toLowerCase());
