"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Bot,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "Tell me about Keshav.",
  "Explain Quantara AI.",
  "What is LearnForge?",
  "Explain the smart traffic project.",
  "What technologies does Keshav use?",
] as const;

export function KeshavAssistant() {
  const [open, setOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState<{
    checked: boolean;
    configured: boolean;
    provider: string | null;
  }>({
    checked: false,
    configured: false,
    provider: null,
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I am Keshav AI Assistant. Ask me about Keshav's education at IIIT Lucknow, Quantara AI, PulseRoute, LearnForge, technical skills, achievements, or competitive programming profiles.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const listEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef<number>(1);
  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open || backendStatus.checked) return;
    let active = true;

    fetch("/api/assistant")
      .then((res) => res.json())
      .then((data: { configured?: boolean; provider?: string | null }) => {
        if (!active) return;
        setBackendStatus({
          checked: true,
          configured: Boolean(data.configured),
          provider: data.provider ?? null,
        });
      })
      .catch(() => {
        if (!active) return;
        setBackendStatus({
          checked: true,
          configured: false,
          provider: null,
        });
      });

    return () => {
      active = false;
    };
  }, [open, backendStatus.checked]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: nextId("user"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const apiPayload = nextMessages
        .filter((m) => m.role === "user" || m.role === "assistant")
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiPayload }),
      });

      const data = (await res.json()) as {
        configured?: boolean;
        provider?: string;
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        if (data.configured === false) {
          setBackendStatus({
            checked: true,
            configured: false,
            provider: null,
          });
        }
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("sys"),
            role: "system",
            content:
              data.error ??
              "AI backend is unavailable right now. Please ensure an API key is configured on the server.",
          },
        ]);
      } else {
        setBackendStatus({
          checked: true,
          configured: true,
          provider: data.provider ?? backendStatus.provider,
        });
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("ai"),
            role: "assistant",
            content: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("sys"),
          role: "system",
          content: "Network error while contacting /api/assistant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[75]">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Keshav AI Assistant Chat"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 w-[calc(100vw-2.5rem)] sm:w-[410px] max-h-[78vh] flex flex-col rounded-2xl glass-panel border border-[#343329] shadow-[0_24px_80px_rgba(0,0,0,0.88)] overflow-hidden"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 border-b border-[#343329] bg-[#0D0D0B]/95 px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFD43B]/40 bg-gradient-to-br from-[#FFD43B]/20 to-[#F5B82E]/15 text-[#FFD43B]">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FFF8E7] truncate">
                    Keshav AI Assistant
                  </h2>
                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    {!backendStatus.checked ? (
                      <span className="text-[#A9A69B]">Checking AI backend...</span>
                    ) : backendStatus.configured ? (
                      <>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFD43B] shadow-[0_0_8px_#FFD43B]" />
                        <span className="text-[#FFD43B] uppercase">
                          Connected ({backendStatus.provider})
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E]" />
                        <span className="text-[#FFC857]">
                          AI Backend Not Configured
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Keshav AI Assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#343329] bg-[#171713] text-[#A9A69B] hover:border-[#FFD43B]/40 hover:text-[#FFF8E7] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* Unconfigured Backend Notice */}
            {backendStatus.checked && !backendStatus.configured && (
              <div className="border-b border-[#F5B82E]/25 bg-[#F5B82E]/10 px-4 py-2.5 flex items-start gap-2.5 text-xs text-[#FFF8E7]">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#FFD43B] mt-0.5" />
                <p className="leading-relaxed">
                  AI backend is not configured yet. Add{" "}
                  <code className="font-mono text-[11px] text-[#FFD43B]">
                    OPENAI_API_KEY
                  </code>{" "}
                  or{" "}
                  <code className="font-mono text-[11px] text-[#FFD43B]">
                    GEMINI_API_KEY
                  </code>{" "}
                  to <code className="font-mono text-[11px] text-[#FFD43B]">.env.local</code>{" "}
                  to enable live AI responses.
                </p>
              </div>
            )}

            {/* Message Thread */}
            <div
              aria-live="polite"
              aria-label="Conversation messages"
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[230px]"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`flex items-start gap-2.5 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border mt-0.5 ${
                      msg.role === "user"
                        ? "border-[#FFD43B]/45 bg-[#FFD43B]/15 text-[#FFD43B]"
                        : msg.role === "system"
                        ? "border-[#F5B82E]/45 bg-[#F5B82E]/15 text-[#FFC857]"
                        : "border-[#FFC857]/35 bg-[#171713] text-[#FFC857]"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5" />
                    ) : msg.role === "system" ? (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                  </span>

                  <div
                    className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-[#FFD43B]/20 to-[#F5B82E]/15 border border-[#FFD43B]/35 text-[#FFF8E7]"
                        : msg.role === "system"
                        ? "bg-[#F5B82E]/10 border border-[#F5B82E]/30 text-[#FFF8E7]"
                        : "bg-[#171713] border border-[#343329] text-[#F7F4EA]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#FFD43B]/35 bg-[#171713] text-[#FFD43B]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <div className="rounded-xl border border-[#343329] bg-[#171713] px-4 py-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFD43B] animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFC857] animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E] animate-bounce" />
                  </div>
                </motion.div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Suggested Questions */}
            <div className="border-t border-[#343329] bg-[#0D0D0B]/70 px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#A9A69B] mb-2">
                Suggested Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(q)}
                    className="rounded-lg border border-[#343329] bg-[#171713] px-2.5 py-1 text-[11px] text-[#F7F4EA]/90 transition-colors hover:border-[#FFD43B]/50 hover:bg-[#FFD43B]/10 hover:text-[#FFF8E7] disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-[#343329] bg-[#0D0D0B]/95 p-3 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Ask Keshav AI Assistant"
                placeholder="Ask about Keshav's projects, skills, or background..."
                className="flex-1 rounded-xl border border-[#343329] bg-[#171713] px-3.5 py-2.5 text-xs sm:text-sm text-[#F7F4EA] placeholder:text-[#A9A69B]/70 focus:border-[#FFD43B]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] text-[#0D0D0B] shadow-[0_0_18px_rgba(255,212,59,0.3)] transition-opacity disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        aria-expanded={open}
        aria-label="Toggle Keshav AI Assistant"
        className="ml-auto flex items-center gap-2.5 rounded-full border border-[#FFD43B]/45 bg-[#171713]/95 px-4 py-3 text-[#FFF8E7] shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_28px_rgba(255,212,59,0.2)] backdrop-blur-xl transition-colors hover:border-[#FFD43B]/80"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD43B] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFD43B]" />
        </span>
        <Bot className="h-4 w-4 text-[#FFD43B]" />
        <span className="font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-semibold tracking-tight">
          Keshav AI Assistant
        </span>
      </motion.button>
    </div>
  );
}
