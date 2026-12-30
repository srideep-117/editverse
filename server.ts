import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_TURNS = 10;

interface ChatHistoryEntry {
  role: "user" | "assistant";
  text: string;
}

const TUTOR_SYSTEM_INSTRUCTION = `You are EDITVERSE AI, an experienced post-production instructor and PC video editing tutor inside the EDITVERSE online academy.
You teach video editing across DaVinci Resolve, Adobe Premiere Pro, CapCut Desktop, Filmora, Shotcut, and Kdenlive, from absolute beginners to senior finishing editors.
Keep answers clear, structured, and immediately actionable.
- Give concrete steps, shortcut keys (noting Windows/macOS differences when useful), frame rates, bitrates, codec recommendations, and pacing or color science reasoning.
- Format responses cleanly with short headings, bullet points, or numbered steps when helpful. Avoid fluff or overly long essays.
- Stay focused on video editing, motion graphics, sound design, color grading, codecs/hardware, storytelling, and creative career workflows. Politely redirect off-topic requests back to post-production.`;

function getApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === "MY_GEMINI_API_KEY") {
    return null;
  }
  return key;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = getApiKey();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

function sanitizeHistory(raw: unknown): ChatHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  const entries: ChatHistoryEntry[] = [];
  for (const item of raw.slice(-MAX_HISTORY_TURNS)) {
    if (!item || typeof item !== "object") continue;
    const role = (item as Record<string, unknown>).role;
    const text = (item as Record<string, unknown>).text;
    if ((role === "user" || role === "assistant") && typeof text === "string") {
      const trimmed = text.trim();
      if (trimmed) {
        entries.push({ role, text: trimmed.slice(0, MAX_MESSAGE_LENGTH) });
      }
    }
  }
  return entries;
}

function buildConversationPrompt(message: string, history: ChatHistoryEntry[]): string {
  if (history.length === 0) {
    return message;
  }
  const transcript = history
    .map((entry) => `${entry.role === "user" ? "Student" : "EDITVERSE AI"}: ${entry.text}`)
    .join("\n\n");
  return `Previous conversation context:\n${transcript}\n\nLatest student question:\n${message}`;
}

function classifyGeminiError(err: unknown): { status: number; message: string; code: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (lower.includes("api_key_invalid") || lower.includes("permission_denied") || lower.includes("403")) {
    return {
      status: 403,
      code: "API_KEY_INVALID",
      message:
        "Your Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets and try again.",
    };
  }
  if (lower.includes("resource_exhausted") || lower.includes("429") || lower.includes("quota")) {
    return {
      status: 429,
      code: "QUOTA_EXCEEDED",
      message:
        "The tutor has reached its current rate or quota limit. Please wait a moment and try again, or check billing in Settings > Secrets.",
    };
  }
  if (lower.includes("not_found") || lower.includes("404")) {
    return {
      status: 404,
      code: "MODEL_NOT_FOUND",
      message: "The configured Gemini model could not be reached. Please try again shortly.",
    };
  }

  return {
    status: 502,
    code: "UPSTREAM_ERROR",
    message: "EDITVERSE AI could not complete that request right now. Please try again in a moment.",
  };
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  // Lightweight status endpoint (returns boolean only, never secrets)
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: "editverse-api",
      aiConfigured: Boolean(getApiKey()),
    });
  });

  // Server-side Gemini AI tutor endpoint
  app.post("/api/tutor", async (req: Request, res: Response) => {
    const rawMessage = req.body?.message;
    if (typeof rawMessage !== "string" || rawMessage.trim().length === 0) {
      res.status(400).json({
        error: "Please enter a video editing question before sending.",
        code: "INVALID_INPUT",
      });
      return;
    }

    const message = rawMessage.trim().slice(0, MAX_MESSAGE_LENGTH);
    const history = sanitizeHistory(req.body?.history);

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Live AI tutoring is not connected yet. Configure GEMINI_API_KEY in Settings > Secrets to enable responses from EDITVERSE AI.",
        code: "API_KEY_MISSING",
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: buildConversationPrompt(message, history),
        system_instruction: TUTOR_SYSTEM_INSTRUCTION,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: "EDITVERSE AI returned an empty response. Please rephrase your question and try again.",
          code: "EMPTY_RESPONSE",
        });
        return;
      }

      res.json({
        reply,
        model: "gemini-helium",
      });
    } catch (err) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: classified.message,
        code: classified.code,
      });
    }
  });

  const isProduction = process.env.NODE_ENV === "production";
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((req: Request, res: Response) => {
        if (req.path.startsWith("/api/")) {
          res.status(404).json({ error: "API route not found." });
          return;
        }
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EDITVERSE server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error("Failed to start EDITVERSE server:", err);
  process.exit(1);
});
