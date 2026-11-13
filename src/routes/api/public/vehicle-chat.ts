import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, validateUIMessages } from "ai";
import { vehicleChatInstructions } from "@/lib/chat-policy";

export const Route = createFileRoute("/api/public/vehicle-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin !== new URL(request.url).origin)
          return new Response("This chat must be opened from the JTunes website.", { status: 403 });
        if (Number(request.headers.get("content-length") ?? 0) > 100000)
          return new Response("Conversation is too large. Start a new chat.", { status: 400 });
        const raw = await request.text();
        if (raw.length > 100000)
          return new Response("Conversation is too large. Start a new chat.", { status: 400 });
        try {
          const body = JSON.parse(raw);
          if (
            !Array.isArray(body.messages) ||
            body.messages.length > 100 ||
            body.messages.some(
              (m: { role?: string }) => m.role !== "user" && m.role !== "assistant",
            )
          )
            return new Response("Invalid conversation.", { status: 400 });
          const messages = await validateUIMessages({ messages: body.messages });
          const apiKey = process.env["LOVABLE_API_KEY"];
          if (!apiKey)
            return new Response("AI chat is not configured. Please use the enquiry form.", {
              status: 401,
            });
          const { createResponsesCall } = await import("@/lib/ai/responses");
          const { withLovableAiGatewayRunIdHeader } = await import("@/lib/ai/run-id");
          const call = createResponsesCall(
            request,
            { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" },
            await convertToModelMessages(messages),
            vehicleChatInstructions(),
          );
          return withLovableAiGatewayRunIdHeader(
            call.result.toUIMessageStreamResponse({
              originalMessages: messages,
              sendReasoning: true,
              onFinish: () => {},
              onError: (error) =>
                error instanceof Error
                  ? error.message
                  : "AI chat could not respond. Please use the enquiry form.",
            }),
            call.gateway,
            { "Cache-Control": "no-store" },
          );
        } catch (error) {
          if (request.signal.aborted) return new Response(null, { status: 499 });
          return new Response(error instanceof Error ? error.message : "Unable to start chat.", {
            status: 400,
          });
        }
      },
    },
  },
});
