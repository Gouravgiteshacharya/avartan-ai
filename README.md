# Avartan AI

Dynamic Product Description Generator Based on Marketplace Reviews.

Avartan AI is a Next.js MVP for turning product URLs, review signals, competitor patterns, market gaps, and customer language into clearer ecommerce listing copy. The app is designed as a demo-ready commerce intelligence workflow, with transparent fallback behavior when live AI or marketplace integrations are unavailable.

## Current MVP

- Landing page and guided onboarding bridge
- Product URL input and demo product flow
- Basic URL-based product profile extraction
- Editable product profile
- 100-product demo intelligence dataset
- Signal Discovery
- Review Intelligence
- Market Gap Radar
- AI Listing Generator
- Before vs After comparison
- AI Assistant
- Clickable cards and detail drawers
- localStorage selected product persistence

## AI Implementation

OpenAI API usage is handled through server-side API routes only:

- `/api/generate-listing`
- `/api/assistant`

The API key is read from `process.env.OPENAI_API_KEY` on the server and is never exposed to the client.

AI listing generation uses the selected product profile, review signals, competitor patterns, market gaps, seller advantages, listing gaps, and customer language as context. The assistant uses the same selected product intelligence to answer product and market questions.

If the API key is missing, the OpenAI API fails, or the AI response cannot be validated as structured JSON, Avartan falls back to deterministic demo intelligence so the app remains usable.

## What Is Real In This MVP

- Product URL input
- Basic URL-based profile extraction
- Editable product profile
- 100-product demo intelligence dataset
- AI listing generation through server-side API routes
- AI assistant through server-side API routes
- Fallback listing generation
- Clickable dashboard cards and detail drawers
- Local product persistence in the browser

## What Is Simulated In This MVP

- Live marketplace scraping
- Real-time Amazon, Flipkart, Myntra, or Nykaa review extraction
- Live Reddit, X, Instagram, or LinkedIn crawling
- Automated competitor discovery
- Real social listening
- Live marketplace ranking or pricing intelligence

## Demo Intelligence Mode

This MVP uses URL-based extraction, editable product profiles, and a 100-product demo intelligence dataset. Live marketplace scraping and social listening are planned for future scope.

Unknown real product URLs do not block the workflow. Avartan extracts basic details from the URL, creates an editable temporary product profile, and allows the user to continue with fallback listing generation or load the closest demo intelligence profile.

## Future Scope

- Amazon, Flipkart, Myntra, and Shopify integrations
- Review extraction APIs
- Social listening APIs
- Competitor crawling
- Real-time web search
- Saved projects and user accounts
- Team workspace
- Export reports

## Development

```bash
npm install
npm run dev
npm run build
```

The app should build and run without an OpenAI API key because fallback demo intelligence is part of the MVP behavior.
