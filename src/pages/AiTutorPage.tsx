import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUp, Loader2, RotateCcw, Trash2 } from "lucide-react";
import type { ChatMessage } from "../types/editverse";

const SUGGESTED_QUESTIONS = [
  "Should I learn DaVinci Resolve or Premiere Pro as a complete beginner?",
  "What are the best H.264 export settings for crisp 4K YouTube videos?",
  "Explain the difference between a J-cut and an L-cut with an example.",
  "How do I stop 4K timeline playback from lagging on a 16 GB PC?",
  "How do I read a waveform scope when balancing exposure?",
];

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-1",
    role: "assistant",
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    text: "Welcome to EDITVERSE AI. Ask anything about video editing workflows, keyboard shortcuts, color grading nodes, sound mixing, pacing, or PC hardware settings.",
  };
}

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={index} className="h-2.5" />;
    }
    if (trimmed.startsWith("### ") || trimmed.startsWith("## ")) {
      return (
        <p key={index} className="mt-2 font-semibold text-white">
          {trimmed.replace(/^#{2,3}\s+/, "")}
        </p>
      );
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      return (
        <p key={index} className="pl-3.5 text-[#D1D6E6]">
          • {trimmed.slice(2).replace(/\*\*/g, "")}
        </p>
      );
    }
    return (
      <p key={index} className="text-[#D1D6E6]">
        {trimmed.replace(/\*\*/g, "")}
      </p>
    );
  });
}

export function AiTutorPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.aiConfigured === "boolean") {
          setAiConfigured(data.aiConfigured);
        }
      })
      .catch(() => {
        if (!cancelled) setAiConfigured(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const historySnapshot = messages
      .filter((m) => !m.error && m.id !== "welcome-1")
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setLastFailedPrompt(null);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errText =
          typeof data?.error === "string"
            ? data.error
            : "Unable to reach EDITVERSE AI right now. Please try again.";
        setLastFailedPrompt(trimmed);
        if (data?.code === "API_KEY_MISSING") {
          setAiConfigured(false);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            text: errText,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            error: true,
          },
        ]);
        return;
      }

      const replyText =
        typeof data?.reply === "string" && data.reply.trim().length > 0
          ? data.reply.trim()
          : "The tutor returned an empty response. Please try asking again.";

      setAiConfigured(true);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Network error while contacting the EDITVERSE AI server. Check your connection and retry.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          error: true,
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

  const clearChat = () => {
    setMessages([createWelcomeMessage()]);
    setLastFailedPrompt(null);
  };

  return (
    <div className="page-enter mx-auto flex h-[calc(100vh-3.5rem)] lg:h-screen max-w-[1060px] flex-col px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-[#1A1E2C] pb-5">
        <div>
          <h1 className="text-[26px] font-bold tracking-[-0.02em] text-white sm:text-[32px]">
            EDITVERSE AI
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Your dedicated post-production tutor powered by a secure server-side Gemini endpoint.
          </p>
        </div>
        <button
          type="button"
          onClick={clearChat}
          className="inline-flex items-center gap-2 rounded-lg bg-[#12151F] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] border border-[#22273A] hover:border-[#8B5CF6]/55 hover:text-white transition-colors whitespace-nowrap"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear chat
        </button>
      </div>

      {/* Informative notice only when server reports missing Gemini API key */}
      {aiConfigured === false && (
        <div
          role="status"
          className="mt-4 flex shrink-0 items-start gap-3 rounded-xl border border-[#3B2E5C] bg-[#141024] p-3.5 text-xs leading-relaxed text-[#DDD6FE]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
          <p>
            The live AI endpoint is ready at <span className="font-mono">/api/tutor</span>. Connect
            a <span className="font-mono">GEMINI_API_KEY</span> in{" "}
            <span className="font-semibold text-white">Settings &gt; Secrets</span> to enable
            real-time tutor replies.
          </p>
        </div>
      )}

      {/* Conversation Area */}
      <div className="mt-5 flex-1 overflow-y-auto space-y-5 pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
          >
            <div className="mb-1.5 flex items-center gap-2 text-[11px] text-[#7E879E]">
              <span>{msg.role === "user" ? "You" : "EDITVERSE AI"}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{msg.timestamp}</span>
            </div>

            <div
              className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-5 py-3.5 text-[14.5px] leading-[1.6] ${
                msg.role === "user"
                  ? "bg-gradient-to-br from-[#6D28D9] to-[#2563EB] text-white"
                  : msg.error
                  ? "bg-[#1B1218] border border-[#5B2738] text-[#FECDD3]"
                  : "bg-[#0F1117] border border-[#1E2333] text-[#D1D6E6]"
              }`}
            >
              {msg.error ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                    <p>{msg.text}</p>
                  </div>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt)}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#2A1B24] px-3 py-1.5 text-xs font-medium text-white border border-[#6E3045] hover:border-[#FB7185]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Retry question
                    </button>
                  )}
                </div>
              ) : msg.role === "user" ? (
                <p className="whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <div className="space-y-1">{renderFormattedText(msg.text)}</div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex flex-col items-start">
            <span className="mb-1.5 text-[11px] text-[#7E879E]">EDITVERSE AI</span>
            <div className="inline-flex items-center gap-2.5 rounded-2xl bg-[#0F1117] border border-[#1E2333] px-5 py-3.5 text-sm text-[#A4ACC2]">
              <Loader2 className="h-4 w-4 animate-spin text-[#A78BFA]" />
              Thinking through your question...
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 2 && (
        <div className="mt-4 shrink-0">
          <p className="mb-2 text-xs text-[#7E879E]">Suggested questions</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendMessage(q)}
                disabled={loading}
                className="rounded-lg bg-[#0F1117] px-3 py-2 text-left text-xs text-[#CBD5E1] border border-[#1E2333] hover:border-[#8B5CF6]/55 hover:text-white transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Composer */}
      <form onSubmit={handleSubmit} className="mt-4 shrink-0">
        <div className="flex items-end gap-2.5 rounded-2xl bg-[#0F1117] p-2 border border-[#23283B] focus-within:border-[#8B5CF6]">
          <label htmlFor="ai-tutor-input" className="sr-only">
            Ask EDITVERSE AI a video editing question
          </label>
          <textarea
            id="ai-tutor-input"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void sendMessage(input);
              }
            }}
            placeholder="Ask about pacing, Resolve nodes, Premiere shortcuts, audio loudness..."
            className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2.5 text-[14.5px] text-white placeholder-[#6D768E] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || input.trim().length === 0}
            aria-label="Send message"
            className="accent-button flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white disabled:opacity-40 disabled:pointer-events-none"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
          </button>
        </div>
      </form>
    </div>
  );
}
