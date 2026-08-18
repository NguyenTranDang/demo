"use client";

import { useEffect, useRef, useState } from "react";
import { businessConfig } from "@/config/business";
import {
  EMPTY_QUALIFICATION_STATE,
  type ChatMessage,
  type QualificationState,
} from "@/types/chat";
import type { Lead } from "@/types/lead";
import QualificationSummary from "./QualificationSummary";
import LeadCapturedCard from "./LeadCapturedCard";

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const GREETING_TEXT = `Hi! I'm the ${businessConfig.aiAssistantName}. I can answer quick questions about ${businessConfig.businessShortName} or help get you a free estimate. What's going on with your roof?`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: uid(), role: "assistant", content: GREETING_TEXT, createdAt: Date.now() },
  ]);
  const [qualification, setQualification] = useState<QualificationState>(EMPTY_QUALIFICATION_STATE);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [capturedLead, setCapturedLead] = useState<Lead | null>(null);
  const [mode, setMode] = useState<"live" | "demo" | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Any element on the page with data-open-assistant opens this widget.
  useEffect(() => {
    function handler(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest("[data-open-assistant]");
      if (target) {
        setOpen(true);
      }
    }
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  async function submitLead(q: QualificationState) {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: q.name,
          phone: q.phone,
          email: q.email,
          zip_code: q.zip_code,
          property_type: q.property_type,
          service: q.service,
          project_description: q.project_description || "",
          urgency: q.urgency,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit your request. Please try again.");
        return;
      }
      setCapturedLead(data.lead as Lead);
    } catch {
      setErrorMsg("Network error while submitting your request. Please try again.");
    }
  }

  async function sendMessage(text: string) {
    if (!text.trim() || sending) return;
    setErrorMsg(null);
    const userMsg: ChatMessage = { id: uid(), role: "user", content: text, createdAt: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
          qualification,
        }),
      });

      if (!res.ok) {
        throw new Error("Chat request failed");
      }

      const data = await res.json();
      setMode(data.mode?.startsWith("demo") ? "demo" : "live");
      setQualification(data.qualification);

      const assistantMsg: ChatMessage = {
        id: uid(),
        role: "assistant",
        content: data.reply,
        createdAt: Date.now(),
      };
      setMessages((m) => [...m, assistantMsg]);

      if (data.ready_to_submit) {
        await submitLead(data.qualification);
      }
    } catch {
      setErrorMsg("I'm having trouble responding right now. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-copper text-paper shadow-panel transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
            <path
              d="M4 5h16v10H8l-4 4V5z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={businessConfig.aiAssistantName}
          className="fixed bottom-24 right-4 left-4 z-50 flex max-h-[75vh] flex-col overflow-hidden rounded-sm bg-white shadow-panel sm:bottom-24 sm:right-6 sm:left-auto sm:w-[380px]"
        >
          <div className="flex items-start justify-between gap-3 bg-slate-950 px-5 py-4 text-paper">
            <div>
              <p className="font-display text-sm font-semibold">{businessConfig.aiAssistantName}</p>
              <p className="mt-0.5 text-xs text-paper/60">{businessConfig.aiAssistantSubtitle}</p>
            </div>
            {mode === "demo" && (
              <span className="shrink-0 rounded-sm border border-paper/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-paper/70">
                Demo Mode
              </span>
            )}
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-sm px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-copper text-paper"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="rounded-sm bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500">
                  Typing…
                </div>
              </div>
            )}

            {errorMsg && (
              <p role="alert" className="rounded-sm bg-signal/10 px-3 py-2 text-xs text-signal">
                {errorMsg}
              </p>
            )}

            {capturedLead && <LeadCapturedCard lead={capturedLead} />}

            <QualificationSummary qualification={qualification} />
          </div>

          {!capturedLead && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-800/10 px-3 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
                aria-label="Message"
                disabled={sending}
                className="flex-1 rounded-sm border border-slate-800/15 px-3 py-2 text-sm outline-none focus:border-copper"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="rounded-sm bg-copper px-3.5 py-2 text-sm font-semibold text-paper disabled:opacity-50"
              >
                Send
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}
