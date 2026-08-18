import { NextRequest, NextResponse } from "next/server";
import { isOpenAIConfigured, runOpenAIAssistantTurn } from "@/lib/ai/openai-client";
import { runDemoAssistantTurn } from "@/lib/ai/demo-assistant";
import { EMPTY_QUALIFICATION_STATE, type QualificationState } from "@/types/chat";

export const runtime = "nodejs";

interface ChatRequestBody {
  message: string;
  history: { role: "user" | "assistant"; content: string }[];
  qualification?: QualificationState;
}

export async function POST(req: NextRequest) {
  let body: ChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { message, history = [], qualification = EMPTY_QUALIFICATION_STATE } = body;

  if (typeof message !== "string") {
    return NextResponse.json({ error: "Missing 'message'." }, { status: 400 });
  }

  try {
    if (isOpenAIConfigured) {
      const result = await runOpenAIAssistantTurn(
        [...history, { role: "user", content: message }],
        qualification
      );
      return NextResponse.json({ ...result, mode: "live" });
    }

    const result = runDemoAssistantTurn(message, history, qualification);
    return NextResponse.json({ ...result, mode: "demo" });
  } catch (err) {
    console.error("Chat route error, falling back to demo assistant:", err);
    try {
      const fallback = runDemoAssistantTurn(message, history, qualification);
      return NextResponse.json({ ...fallback, mode: "demo-fallback" });
    } catch (fallbackErr) {
      console.error("Demo assistant fallback also failed:", fallbackErr);
      return NextResponse.json(
        {
          reply:
            "Sorry, I'm having trouble responding right now. You can call us directly or leave your info and we'll follow up.",
          qualification,
          ready_to_submit: false,
          mode: "error",
        },
        { status: 200 }
      );
    }
  }
}
