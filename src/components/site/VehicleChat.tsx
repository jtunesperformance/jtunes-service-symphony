import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Reasoning, ReasoningTrigger, ReasoningContent } from "@/components/ai-elements/reasoning";
import { Shimmer } from "@/components/ai-elements/shimmer";
import logo from "@/assets/jtunes-logo.png.asset.json";

const STORAGE = "jtunes-vehicle-chat-v1";
const INITIAL: UIMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    parts: [
      {
        type: "text",
        text: "Hi, I’m the JTunes AI vehicle guide. What make and model is your car?",
      },
    ],
  },
];

export function VehicleChat() {
  const [loaded, setLoaded] = useState<UIMessage[] | null>(null);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE) ?? "null");
      setLoaded(Array.isArray(stored) && stored.length ? stored : INITIAL);
    } catch {
      setLoaded(INITIAL);
    }
  }, []);
  return loaded ? (
    <ChatConversation initial={loaded} />
  ) : (
    <p className="py-8 text-muted-foreground">Opening your conversation…</p>
  );
}

function ChatConversation({ initial }: { initial: UIMessage[] }) {
  const [text, setText] = useState("");
  const [storageError, setStorageError] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const { messages, sendMessage, status, error, stop, setMessages, clearError } = useChat({
    id: "jtunes-vehicle",
    messages: initial,
    transport: new DefaultChatTransport({ api: "/api/public/vehicle-chat" }),
    onFinish: ({ messages: completed }) => {
      try {
        localStorage.setItem(STORAGE, JSON.stringify(completed));
      } catch {
        setStorageError(true);
      }
    },
  });
  const busy = status === "submitted" || status === "streaming";
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(messages));
    } catch {
      setStorageError(true);
    }
  }, [messages]);
  useEffect(() => {
    if (!busy) input.current?.focus();
  }, [busy]);
  const request = messages
    .filter((m) => m.role === "user")
    .flatMap((m) => m.parts.filter((p) => p.type === "text").map((p) => p.text))
    .join("; ")
    .slice(0, 150);
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <img src={logo.url} alt="JTunes" className="h-10 w-16 object-contain" />
          <div>
            <h2 className="font-bold">Your vehicle guide</h2>
            <p className="text-xs text-muted-foreground">AI-powered · saved in this browser</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          title="Clear conversation"
          aria-label="Clear conversation"
          disabled={busy}
          onClick={() => {
            if (window.confirm("Clear this conversation?")) {
              setMessages(INITIAL);
              clearError();
              setText("");
            }
          }}
        >
          <RotateCcw />
        </Button>
      </div>
      <Conversation className="h-[min(52dvh,520px)] min-h-64">
        <ConversationContent>
          {messages.map((message) => (
            <Message key={message.id} from={message.role}>
              <MessageContent>
                {message.parts.map((part, index) =>
                  part.type === "text" ? (
                    <MessageResponse key={index}>{part.text}</MessageResponse>
                  ) : part.type === "reasoning" ? (
                    <Reasoning
                      key={index}
                      defaultOpen={false}
                      isStreaming={busy && message === messages.at(-1)}
                    >
                      <ReasoningTrigger />
                      <ReasoningContent>{part.text}</ReasoningContent>
                    </Reasoning>
                  ) : null,
                )}
              </MessageContent>
            </Message>
          ))}
          {status === "submitted" && <Shimmer>Checking your details…</Shimmer>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      {error && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          {error.message}
        </p>
      )}
      {storageError && (
        <p className="mb-3 text-xs text-warning">This browser couldn’t save your conversation.</p>
      )}
      <PromptInput
        onSubmit={async () => {
          if (!text.trim() || busy) return;
          const value = text;
          setText("");
          clearError();
          await sendMessage({ text: value });
          input.current?.focus();
        }}
      >
        <PromptInputTextarea
          ref={input}
          aria-label="Your message"
          placeholder="Tell us about your car…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
        <PromptInputFooter className="justify-end">
          <PromptInputSubmit
            status={status}
            onStop={stop}
            disabled={!busy && !text.trim()}
            aria-label={busy ? "Stop response" : "Send message"}
          />
        </PromptInputFooter>
      </PromptInput>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-sm text-xs text-muted-foreground">
          AI guidance isn’t confirmed compatibility or a booking. JTunes checks your vehicle before
          accepting work.
        </p>
        <Button asChild variant="outline">
          <Link to="/quote" search={{ service: "custom", request }}>
            Continue to enquiry <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
