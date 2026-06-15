import type {
  AvartanProduct,
  GeneratedListing,
} from "@/lib/data/avartanDemoProducts";

export interface ListingExplanation {
  reviewSignalsUsed: string[];
  marketGapsAddressed: string[];
  customerPhrasesIncluded: string[];
  whyBetter: string;
}

export interface ListingGenerationResult {
  listing: GeneratedListing;
  explanation: ListingExplanation;
  fallback: boolean;
  notice?: string;
}

export interface AssistantResult {
  answer: string;
  fallback: boolean;
  notice?: string;
}

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

export function isGeneratedListing(value: unknown): value is GeneratedListing {
  if (!value || typeof value !== "object") return false;
  const listing = value as Record<string, unknown>;
  return (
    typeof listing.improvedTitle === "string"
    && typeof listing.shortDescription === "string"
    && typeof listing.longDescription === "string"
    && isStringArray(listing.bulletPoints)
    && isStringArray(listing.seoKeywords)
    && typeof listing.platformSpecificCopy === "string"
    && typeof listing.socialCommerceCaption === "string"
    && isStringArray(listing.improvementSummary)
  );
}

export function isListingExplanation(value: unknown): value is ListingExplanation {
  if (!value || typeof value !== "object") return false;
  const explanation = value as Record<string, unknown>;
  return (
    isStringArray(explanation.reviewSignalsUsed)
    && isStringArray(explanation.marketGapsAddressed)
    && isStringArray(explanation.customerPhrasesIncluded)
    && typeof explanation.whyBetter === "string"
  );
}

export function createFallbackExplanation(
  product: AvartanProduct,
  listing: GeneratedListing = product.fallbackGeneratedListing,
): ListingExplanation {
  const temporary = product.profileType === "temporary";
  return {
    reviewSignalsUsed: temporary
      ? ["No review signals available for this URL-derived profile"]
      : product.reviewSignals.slice(0, 4).map((signal) => `${signal.theme}: ${signal.signalText}`),
    marketGapsAddressed: temporary
      ? ["Add verified specifications and clearer product context"]
      : product.marketGaps.slice(0, 4).map((gap) => `${gap.gapTitle}: ${gap.sellerOpportunity}`),
    customerPhrasesIncluded: temporary
      ? [product.productName, product.category, product.targetCustomer]
      : product.customerLanguage.slice(0, 4).map((item) => item.phrase),
    whyBetter: listing.improvementSummary.join(" "),
  };
}

const first = <T>(items: T[], fallback: T): T => items[0] ?? fallback;

export function createFallbackAssistantAnswer(product: AvartanProduct, prompt: string): string {
  const lower = prompt.toLowerCase();
  const phrase = first(product.customerLanguage, {
    phrase: product.productName,
    frequency: 0,
    sentiment: "Neutral" as const,
    bestUse: "Product title",
  });
  const gap = first(product.marketGaps, {
    id: "fallback-gap",
    gapTitle: "Product clarity",
    gapDescription: "The listing needs verified details and clearer buyer context.",
    customerNeed: "Clear product information",
    competitorWeakness: "Generic product copy",
    sellerOpportunity: "add verified specifications, benefits, and use cases.",
    priority: "High" as const,
  });
  const competitor = product.competitors[0];
  const advantage = first(product.sellerAdvantages, {
    id: "fallback-advantage",
    advantageTitle: "Clearer product proof",
    reason: "Specific, verified details make the listing easier to trust.",
    recommendedAction: "Add verified specifications and concrete customer benefits.",
    expectedImpact: "Improved clarity and buyer confidence.",
  });
  const listingGap = product.listingGaps[0];

  if (lower.includes("amazon") || lower.includes("rewrite")) {
    return product.fallbackGeneratedListing.platformSpecificCopy;
  }
  if (lower.includes("competitor")) {
    const missed = competitor?.missedOpportunities.join(", ") || "specific proof, product clarity, and decision-making details";
    return `The clearest opening for ${product.productName} is ${missed.toLowerCase()}. ${advantage.recommendedAction}`;
  }
  if (lower.includes("phrase") || lower.includes("language")) {
    const phrases = product.customerLanguage.length
      ? product.customerLanguage.slice(0, 4).map((item) => `"${item.phrase}"`).join(", ")
      : `"${product.productName}", "${product.category}", and "${product.targetCustomer}"`;
    return `Use these naturally: ${phrases}. Put the most specific phrase in the title or opening bullet, then support it with verified product details.`;
  }
  if (lower.includes("complaint")) {
    return listingGap
      ? `The strongest friction is ${listingGap.evidenceSignal.toLowerCase()} Fix it by adding: ${listingGap.recommendedFix}`
      : `This URL-derived profile has no review corpus yet. The safest priority is to remove uncertainty with verified materials, dimensions, usage guidance, and clear product claims.`;
  }
  if (lower.includes("premium")) {
    return `Make the copy feel premium through specificity, not extra adjectives. ${advantage.recommendedAction} Lead with one valuable outcome, then prove it with materials, construction, usage, or service details.`;
  }
  return `For ${product.productName}, lead with "${phrase.phrase}" and ${gap.sellerOpportunity.toLowerCase()} This gives buyers a concrete reason to choose the product while keeping the copy grounded in the available profile.`;
}

