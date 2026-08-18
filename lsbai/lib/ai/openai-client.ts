import OpenAI from "openai";
import { buildSystemPrompt } from "./system-prompt";
import type { QualificationState } from "@/types/chat";

const apiKey = process.env.OPENAI_API_KEY;
export const isOpenAIConfigured = Boolean(apiKey);

const client = apiKey ? new OpenAI({ apiKey }) : null;

export interface AssistantTurnResult {
  reply: string;
  qualification: QualificationState;
  ready_to_submit: boolean;
}

export async function runOpenAIAssistantTurn(
  history: { role: "user" | "assistant"; content: string }[],
  qualification: QualificationState
): Promise<AssistantTurnResult> {
  if (!client) {
    throw new Error("OpenAI is not configured");
  }

  const systemPrompt = buildSystemPrompt(qualification);

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    response_format: { type: "json_object" },
    messages: [{ role: "system", content: systemPrompt }, ...history],
  });

  const raw = completion.choices[0]?.message?.content;
  if (!raw) {
    throw new Error("Empty response from OpenAI");
  }

  const parsed = JSON.parse(raw) as AssistantTurnResult;

  // Defensive merge: never let a malformed response drop already-collected fields.
  return {
    reply: parsed.reply?.trim() || "Could you tell me a bit more about what's going on with your roof?",
    qualification: { ...qualification, ...parsed.qualification },
    ready_to_submit: Boolean(parsed.ready_to_submit),
  };
}
