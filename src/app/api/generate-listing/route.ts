import { NextResponse } from "next/server";
import {
  createFallbackExplanation,
  isGeneratedListing,
  isListingExplanation,
  type ListingGenerationResult,
} from "@/lib/aiIntelligence";
import type { AvartanProduct, GeneratedListing } from "@/lib/data/avartanDemoProducts";
import { requestStructuredOpenAI } from "@/lib/openaiResponses.server";

export const runtime = "nodejs";

const listingSchema = {
  type: "object",
  additionalProperties: false,
  required: ["listing", "explanation"],
  properties: {
    listing: {
      type: "object",
      additionalProperties: false,
      required: [
        "improvedTitle",
        "shortDescription",
        "longDescription",
        "bulletPoints",
        "seoKeywords",
        "platformSpecificCopy",
        "socialCommerceCaption",
        "improvementSummary",
      ],
      properties: {
        improvedTitle: { type: "string" },
        shortDescription: { type: "string" },
        longDescription: { type: "string" },
        bulletPoints: { type: "array", items: { type: "string" } },
        seoKeywords: { type: "array", items: { type: "string" } },
        platformSpecificCopy: { type: "string" },
        socialCommerceCaption: { type: "string" },
        improvementSummary: { type: "array", items: { type: "string" } },
      },
    },
    explanation: {
      type: "object",
      additionalProperties: false,
      required: ["reviewSignalsUsed", "marketGapsAddressed", "customerPhrasesIncluded", "whyBetter"],
      properties: {
        reviewSignalsUsed: { type: "array", items: { type: "string" } },
        marketGapsAddressed: { type: "array", items: { type: "string" } },
        customerPhrasesIncluded: { type: "array", items: { type: "string" } },
        whyBetter: { type: "string" },
      },
    },
  },
};

const fallbackResult = (product: AvartanProduct, listing: GeneratedListing): ListingGenerationResult => ({
  listing,
  explanation: createFallbackExplanation(product, listing),
  fallback: true,
  notice: "Using fallback intelligence because AI generation is currently unavailable.",
});

export async function POST(request: Request) {
  let product: AvartanProduct | undefined;
  let fallbackListing: GeneratedListing | undefined;

  try {
    const body = await request.json() as {
      product?: AvartanProduct;
      fallbackListing?: GeneratedListing;
      platform?: string;
      tone?: string;
      goal?: string;
    };
    product = body.product;
    fallbackListing = body.fallbackListing;

    if (!product || !isGeneratedListing(fallbackListing)) {
      return NextResponse.json({ error: "A valid product profile and fallback listing are required." }, { status: 400 });
    }

    const generated = await requestStructuredOpenAI<{
      listing: GeneratedListing;
      explanation: ListingGenerationResult["explanation"];
    }>({
      name: "avartan_listing_generation",
      schema: listingSchema,
      instructions: [
        "You are Avartan AI, an ecommerce listing strategist.",
        "Return only the requested structured output.",
        "Use only the supplied product profile and intelligence. Never invent materials, dimensions, certifications, ratings, or performance claims.",
        "For empty intelligence arrays, write useful copy from the editable profile and acknowledge no unsupported evidence.",
        "Create clear, specific, conversion-aware copy for the selected platform, tone, and goal.",
      ].join(" "),
      input: {
        selectedPlatform: body.platform || product.platform,
        selectedTone: body.tone || product.tonePreference,
        selectedGoal: body.goal || product.primaryGoal,
        productProfile: {
          productName: product.productName,
          brandName: product.brandName,
          platform: product.platform,
          segment: product.segment,
          category: product.category,
          subcategory: product.subcategory,
          targetCustomer: product.targetCustomer,
          currentTitle: product.currentTitle,
          currentDescription: product.currentDescription,
          currentBullets: product.currentBullets,
        },
        reviewSignals: product.reviewSignals,
        customerLanguage: product.customerLanguage,
        marketGaps: product.marketGaps,
        listingGaps: product.listingGaps,
        sellerAdvantages: product.sellerAdvantages,
      },
    });

    if (!isGeneratedListing(generated.listing) || !isListingExplanation(generated.explanation)) {
      return NextResponse.json(fallbackResult(product, fallbackListing));
    }

    return NextResponse.json({
      listing: generated.listing,
      explanation: generated.explanation,
      fallback: false,
    } satisfies ListingGenerationResult);
  } catch {
    if (product && fallbackListing && isGeneratedListing(fallbackListing)) {
      return NextResponse.json(fallbackResult(product, fallbackListing));
    }
    return NextResponse.json({ error: "Unable to process this product profile." }, { status: 400 });
  }
}

