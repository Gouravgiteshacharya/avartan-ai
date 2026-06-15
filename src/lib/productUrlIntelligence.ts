import {
  avartanDemoProducts,
  type AvartanProduct,
  type GeneratedListing,
  type MarketplacePlatform,
} from "./data/avartanDemoProducts";

const genericPathWords = new Set([
  "product",
  "products",
  "item",
  "p",
  "dp",
  "buy",
  "shop",
  "store",
  "www",
  "in",
  "com",
]);

const tokenize = (value: string) =>
  decodeURIComponent(value)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !genericPathWords.has(word));

const titleCase = (words: string[]) =>
  words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

export function normalizeUrl(input: string): URL | null {
  const value = input.trim();
  if (!value) return null;
  try {
    const normalized = /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`;
    const parsed = new URL(normalized);
    if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname.includes(".")) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function detectPlatformFromUrl(input: string): MarketplacePlatform {
  const hostname = normalizeUrl(input)?.hostname.toLowerCase() ?? "";
  if (hostname.includes("amazon")) return "Amazon";
  if (hostname.includes("flipkart")) return "Flipkart";
  if (hostname.includes("myntra")) return "Myntra";
  if (hostname.includes("nykaa")) return "Nykaa";
  if (hostname.includes("meesho")) return "Meesho";
  if (hostname.includes("instagram")) return "Instagram Store";
  if (hostname.includes("shopify")) return "Shopify";
  return "Brand Website";
}

export function extractProductNameFromUrl(input: string): string {
  const parsed = normalizeUrl(input);
  if (!parsed) return "Untitled Product";

  const pathSegments = parsed.pathname.split("/").filter(Boolean);
  const candidateSegments = pathSegments
    .map((segment) => tokenize(segment))
    .filter((words) => words.length > 0);
  const bestWords = candidateSegments.sort((a, b) => b.length - a.length)[0] ?? [];
  return titleCase(bestWords) || "Untitled Product";
}

export function extractBrandNameFromUrl(input: string): string {
  const parsed = normalizeUrl(input);
  if (!parsed) return "Unknown Brand";
  const hostname = parsed.hostname.replace(/^www\./, "");
  const domainWord = hostname.split(".")[0];
  if (!domainWord || ["amazon", "flipkart", "myntra", "nykaa", "meesho", "instagram"].includes(domainWord)) {
    return "Unknown Brand";
  }
  return titleCase(tokenize(domainWord)) || "Unknown Brand";
}

export function findDemoProductByUrl(input: string): AvartanProduct | undefined {
  const parsed = normalizeUrl(input);
  if (!parsed) return undefined;
  const normalized = `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "").toLowerCase();
  return avartanDemoProducts.find((product) => product.productUrl.toLowerCase() === normalized);
}

export function findPartialDemoProduct(input: string): AvartanProduct | undefined {
  const parsed = normalizeUrl(input);
  if (!parsed) return undefined;
  const searchable = `${parsed.pathname} ${extractProductNameFromUrl(input)}`.toLowerCase();
  const inputWords = new Set(tokenize(searchable));

  return avartanDemoProducts.find((product) => {
    if (searchable.includes(product.slug)) return true;
    const productWords = tokenize(`${product.slug} ${product.productName}`);
    return productWords.length >= 3 && productWords.every((word) => inputWords.has(word));
  });
}

export function findClosestDemoProduct(input: string): AvartanProduct {
  const inputWords = new Set(tokenize(input));
  let bestProduct = avartanDemoProducts[0];
  let bestScore = -1;

  for (const product of avartanDemoProducts) {
    const productWords = tokenize(
      `${product.productName} ${product.slug} ${product.segment} ${product.category} ${product.subcategory}`,
    );
    const score = productWords.reduce((total, word) => total + (inputWords.has(word) ? 1 : 0), 0);
    if (score > bestScore) {
      bestProduct = product;
      bestScore = score;
    }
  }

  return bestProduct;
}

export function createBasicGeneratedListing(product: Pick<
  AvartanProduct,
  "productName" | "brandName" | "category" | "targetCustomer" | "platform"
>): GeneratedListing {
  const audience = product.targetCustomer || "everyday shoppers";
  return {
    improvedTitle: `${product.brandName} ${product.productName} — Clear, Practical ${product.category}`,
    shortDescription: `${product.productName} is presented with clear product context for ${audience}, making it easier to understand the offer and decide with confidence.`,
    longDescription: `Meet the ${product.productName} from ${product.brandName}. This editable MVP listing focuses on straightforward benefits, practical product context, and clearer expectations for ${audience}. Add verified materials, dimensions, usage details, and proof points before publishing to create a more complete customer-facing description.`,
    bulletPoints: [
      `Clear product positioning for ${audience}`,
      "Editable details for materials, dimensions, usage, and care",
      "Structured to reduce common pre-purchase uncertainty",
      `Adaptable for ${product.platform} and other ecommerce channels`,
      "Review all claims and specifications before publishing",
    ],
    seoKeywords: tokenize(`${product.productName} ${product.category}`).slice(0, 8),
    platformSpecificCopy: `${product.productName} by ${product.brandName}. Add verified product specifications and customer benefits to complete this ${product.platform} listing.`,
    socialCommerceCaption: `Discover ${product.productName}. Clearer details, practical positioning, and an editable foundation for your next product story.`,
    improvementSummary: [
      "Replaces an incomplete title with clear product positioning",
      "Adds a practical audience and use context",
      "Creates scannable bullets ready for verified product details",
      "Keeps unsupported marketplace and review claims out of the copy",
    ],
  };
}

export function createTemporaryProduct(input: string): AvartanProduct {
  const parsed = normalizeUrl(input);
  if (!parsed) throw new Error("Invalid product URL");
  const productName = extractProductNameFromUrl(input);
  const brandName = extractBrandNameFromUrl(input);
  const platform = detectPlatformFromUrl(input);
  const base = {
    productName,
    brandName,
    category: "General Ecommerce Product",
    targetCustomer: "Online shoppers",
    platform,
  };

  return {
    profileType: "temporary",
    intelligenceNote: "Live extraction is limited in this MVP. This profile uses URL-based details and does not include simulated review, competitor, or market-gap evidence unless you load a demo profile.",
    id: `temporary-${Date.now()}`,
    slug: `temporary-${tokenize(productName).join("-") || "product"}`,
    productUrl: parsed.toString(),
    platform,
    segment: "Fashion & Apparel",
    category: base.category,
    subcategory: "Product Listing",
    productName,
    brandName,
    price: 0,
    currency: "INR",
    rating: 0,
    reviewCount: 0,
    productImage: "",
    currentTitle: productName,
    currentDescription: "Add current product description here.",
    currentBullets: ["Add a verified product benefit", "Add materials, dimensions, or usage details"],
    targetCustomer: base.targetCustomer,
    tonePreference: "Premium",
    primaryGoal: "More clarity",
    extractedProfile: {
      extractionConfidence: 45,
      extractedFrom: ["Product URL", "URL slug", "Domain"],
      productNameFound: productName !== "Untitled Product",
      brandNameFound: brandName !== "Unknown Brand",
      categoryFound: false,
      descriptionFound: false,
      reviewsFound: false,
      editableFields: ["Product name", "Brand name", "Segment", "Category", "Subcategory", "Platform", "Price", "Rating", "Review count", "Current title", "Current description", "Current bullets", "Target customer", "Tone preference", "Primary goal"],
      extractionNote: "We extracted basic details from your product URL. Some fields may need confirmation because live marketplace scraping is not enabled in this MVP.",
    },
    sourceDiscovery: [],
    reviewSignals: [],
    socialSignals: [],
    competitors: [],
    marketGaps: [],
    listingGaps: [],
    customerLanguage: [],
    categoryFlaws: [],
    sellerAdvantages: [],
    fallbackGeneratedListing: createBasicGeneratedListing(base),
  };
}
