import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";

const models = {
  google: google("gemini-1.5-flash"),
  openai: openai("gpt-4o-mini"),
  anthropic: anthropic("claude-3-5-haiku-20241022"),
};

export async function POST(req: Request) {
  const { prompt, provider = "google" } = await req.json();

  if (!prompt) {
    return new Response("Prompt is required", { status: 400 });
  }

  const model = models[provider as keyof typeof models];

  if (!model) {
    return new Response("Invalid provider", { status: 400 });
  }

  const result = streamText({
    model,
    prompt,
    maxOutputTokens: 200,
  });

  return result.toUIMessageStreamResponse();
}
