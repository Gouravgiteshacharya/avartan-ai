const OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses";

type JsonSchema = Record<string, unknown>;

interface OpenAITextContent {
  type?: string;
  text?: string;
}

interface OpenAIOutputItem {
  type?: string;
  content?: OpenAITextContent[];
}

interface OpenAIResponseBody {
  output?: OpenAIOutputItem[];
  error?: { message?: string };
}

export class OpenAIUnavailableError extends Error {}

export async function requestStructuredOpenAI<T>({
  name,
  schema,
  instructions,
  input,
}: {
  name: string;
  schema: JsonSchema;
  instructions: string;
  input: unknown;
}): Promise<T> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new OpenAIUnavailableError("OPENAI_API_KEY is not configured.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(OPENAI_RESPONSES_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
        store: false,
        instructions,
        input: JSON.stringify(input),
        reasoning: { effort: "low" },
        text: {
          format: {
            type: "json_schema",
            name,
            strict: true,
            schema,
          },
        },
      }),
      signal: controller.signal,
    });

    const body = await response.json() as OpenAIResponseBody;
    if (!response.ok) {
      throw new OpenAIUnavailableError(body.error?.message || `OpenAI returned ${response.status}.`);
    }

    const outputText = body.output
      ?.flatMap((item) => item.content ?? [])
      .find((content) => content.type === "output_text")
      ?.text;

    if (!outputText) {
      throw new OpenAIUnavailableError("OpenAI did not return structured output.");
    }

    try {
      return JSON.parse(outputText) as T;
    } catch {
      throw new OpenAIUnavailableError("OpenAI returned invalid JSON.");
    }
  } catch (error) {
    if (error instanceof OpenAIUnavailableError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new OpenAIUnavailableError("OpenAI request timed out.");
    }
    throw new OpenAIUnavailableError(error instanceof Error ? error.message : "OpenAI request failed.");
  } finally {
    clearTimeout(timeout);
  }
}
