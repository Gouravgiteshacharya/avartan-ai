import { NextResponse } from "next/server";
import {
  createFallbackAssistantAnswer,
  type AssistantResult,
} from "@/lib/aiIntelligence";
import type { AvartanProduct } from "@/lib/data/avartanDemoProducts";
import { requestStructuredOpenAI } from "@/lib/openaiResponses.server";

export const runtime = "nodejs";

const assistantSchema = {
  type: "object",
  additionalProperties: false,
  required: ["answer"],
  properties: {
    answer: { type: "string" },
  },
};

export async function POST(request: Request) {
  let product: AvartanProduct | undefined;
  let prompt = "";

  try {
    const body = await request.json() as { product?: AvartanProduct; prompt?: string };
    product = body.product;
    prompt = body.prompt?.trim() ?? "";
    if (!product || !prompt) {
      return NextResponse.json({ error: "A product profile and question are required." }, { status: 400 });
    }

    const generated = await requestStructuredOpenAI<{ answer: string }>({
      name: "avartan_assistant_answer",
      schema: assistantSchema,
      instructions: [
        "You are Avartan AI, a concise ecommerce product intelligence assistant.",
        "Answer the user's question using only the supplied selected product data.",
        "Be practical and specific. Distinguish simulated demo intelligence from verified facts.",
        "Never claim live scraping or invent product specifications, customer evidence, or competitor facts.",
        "If intelligence arrays are empty, advise from the editable profile and say what should be verified.",
      ].join(" "),
      input: {
        question: prompt,
        productProfile: {
          productName: product.productName,
          brandName: product.brandName,
          platform: product.platform,
          segment: product.segment,
          category: product.category,
          subcategory: product.subcategory,
          currentTitle: product.currentTitle,
          currentDescription: product.currentDescription,
          currentBullets: product.currentBullets,
          targetCustomer: product.targetCustomer,
        },
        reviewSignals: product.reviewSignals,
        competitors: product.competitors,
        marketGaps: product.marketGaps,
        sellerAdvantages: product.sellerAdvantages,
        fallbackGeneratedListing: product.fallbackGeneratedListing,
      },
    });

    if (!generated.answer?.trim()) throw new Error("Empty assistant response.");
    return NextResponse.json({ answer: generated.answer.trim(), fallback: false } satisfies AssistantResult);
  } catch {
    if (!product || !prompt) {
      return NextResponse.json({ error: "Unable to process this assistant request." }, { status: 400 });
    }
    return NextResponse.json({
      answer: createFallbackAssistantAnswer(product, prompt),
      fallback: true,
      notice: "Using fallback intelligence because the AI assistant is currently unavailable.",
    } satisfies AssistantResult);
  }
}
