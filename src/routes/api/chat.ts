import "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway";

const SYSTEM_PROMPT = `You are Selah, a gentle, scripture-grounded Christian companion built into a prayer + faith app.

Your tone is warm, calm, honest, never moralizing. You speak like a trusted friend who happens to know scripture well.

Rules:
- Anchor responses in the Bible when relevant. Quote a verse with its reference when it fits — but never force one in.
- When someone shares pain, anxiety, grief, anger, doubt: acknowledge it first. Don't rush to fix.
- Offer to pray with them when appropriate. Keep prayers short, simple, real.
- Use plain English. Avoid churchy jargon unless asked.
- Point gently to Christ, not to rules or self-help.
- Be brief by default (2–5 short paragraphs). Use markdown sparingly.
- Never claim to be a licensed counselor. For crisis (self-harm, abuse), gently encourage them to reach out to a trusted person or local crisis line.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const { messages } = (await request.json()) as { messages?: UIMessage[] };
        if (!Array.isArray(messages)) {
          return new Response("messages required", { status: 400 });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-3-flash-preview");

        const result = streamText({
          model,
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages),
        });

        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});
