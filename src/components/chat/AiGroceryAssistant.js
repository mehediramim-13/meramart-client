"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { sendAiChat } from "@/services/ai.service";
import { getProductId } from "@/lib/format";
import { SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/cn";

const SUGGESTED_PROMPTS = [
  "What fresh vegetables are in stock today?",
  "Show me discounted groceries on offer",
  "Suggest items for a quick family dinner",
  "Healthy breakfast essentials under ৳500",
];

function TypingDots() {
  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border bg-elevated px-4 py-3"
      aria-label="Assistant is typing"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-typing size-2 rounded-full bg-primary"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </div>
  );
}

const WELCOME_MSG = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm your MeraMart Grocery Assistant. Ask me for meal ideas, today's store discounts, or specific items in stock and I'll find real products you can add straight to your cart.",
  products: [],
};

export default function AiGroceryAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const idCounterRef = useRef(0);
  const hasMobileStickyBar = pathname?.startsWith("/products/");

  useEffect(() => {
    if (!open) return;
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function sendMessage(rawText) {
    const text = String(rawText ?? input).trim();
    if (!text || loading) return;

    idCounterRef.current += 1;
    const userMsg = {
      id: `user-${idCounterRef.current}`,
      role: "user",
      content: text,
      products: [],
    };

    const history = messages
      .filter((m) => m.id !== "welcome" && !m.isError)
      .slice(-16)
      .map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      let res;
      try {
        res = await sendAiChat({ message: text, history });
      } catch (firstErr) {
        if (firstErr?.status === 502 || firstErr?.status === 503) {
          await new Promise((resolve) => setTimeout(resolve, 650));
          res = await sendAiChat({ message: text, history });
        } else {
          throw firstErr;
        }
      }
      idCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${idCounterRef.current}`,
          role: "assistant",
          content:
            res.reply ||
            "Here are some groceries from our partner stores that might help.",
          products: res.products || [],
        },
      ]);
    } catch (err) {
      const friendly =
        err?.status === 429
          ? "I'm getting a lot of grocery questions right now! Please wait a moment and try again."
          : err?.message ||
            "I couldn't reach the MeraMart assistant right now. Please try again in a moment.";

      idCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${idCounterRef.current}`,
          role: "assistant",
          content: friendly,
          products: [],
          isError: true,
          retryPrompt: text,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? "Close AI Grocery Assistant" : "Open AI Grocery Assistant"}
        aria-expanded={open}
        className={cn(
          "fixed right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full border border-white/20 bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lift transition-colors hover:bg-primary-hover sm:right-6",
          hasMobileStickyBar
            ? "bottom-24 lg:bottom-6"
            : "bottom-5 sm:bottom-6"
        )}
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Sparkles className="size-5 text-accent" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {open ? "Close Assistant" : "Grocery AI"}
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            key="ai-chat-window"
            role="dialog"
            aria-label="MeraMart AI Grocery Assistant"
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={SPRING_SNAPPY}
            className={cn(
              "fixed inset-0 z-50 flex flex-col overflow-hidden bg-surface shadow-lift",
              "sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(640px,calc(100dvh-8rem))] sm:w-[420px] sm:rounded-3xl sm:border sm:border-border"
            )}
          >
            <header className="flex items-center justify-between gap-3 border-b border-border bg-primary/95 px-4 py-3.5 text-primary-foreground backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-white/15 text-accent">
                  <Bot className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold leading-tight">
                    MeraMart AI Assistant
                  </h2>
                  <p className="text-[11px] opacity-80">
                    Grounded in live store inventory
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages([WELCOME_MSG])}
                  title="Start fresh conversation"
                  aria-label="Reset conversation"
                  className="inline-flex size-9 items-center justify-center rounded-xl text-primary-foreground/80 transition-colors hover:bg-white/15 hover:text-primary-foreground"
                >
                  <RotateCcw className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="inline-flex size-9 items-center justify-center rounded-xl text-primary-foreground/80 transition-colors hover:bg-white/15 hover:text-primary-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col gap-2.5",
                      isUser ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                        isUser
                          ? "rounded-br-md bg-primary text-primary-foreground"
                          : msg.isError
                            ? "rounded-bl-md border border-danger/30 bg-danger/10 text-danger"
                            : "rounded-bl-md border border-border bg-elevated text-foreground"
                      )}
                    >
                      <p>{msg.content}</p>
                      {msg.isError && msg.retryPrompt && (
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => sendMessage(msg.retryPrompt)}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg border border-danger/35 bg-surface px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-elevated disabled:opacity-50"
                        >
                          <RotateCcw className="size-3" aria-hidden="true" />
                          Try again
                        </button>
                      )}
                    </div>

                    {Array.isArray(msg.products) && msg.products.length > 0 && (
                      <div className="grid w-full grid-cols-1 gap-3 xs:grid-cols-2">
                        {msg.products.map((product) => (
                          <ProductCard
                            key={getProductId(product)}
                            product={product}
                            actionMode="addToCart"
                            compact
                            animateInView={false}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <TypingDots />
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="space-y-2 pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Try asking
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="rounded-full border border-border bg-surface px-3 py-1.5 text-left text-xs font-medium text-foreground shadow-soft transition-colors hover:border-primary hover:bg-primary-soft/50 hover:text-primary"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-border bg-surface p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1500}
                placeholder="Ask for groceries, recipes, or deals..."
                aria-label="Message AI Grocery Assistant"
                className="min-h-11 flex-1 rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-soft transition-all hover:bg-accent-hover active:scale-95 disabled:pointer-events-none disabled:opacity-45"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
