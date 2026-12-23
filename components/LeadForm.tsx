"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { LeadKind } from "@/lib/leads";
import { showToast } from "./Toast";

type Props = {
  kind: LeadKind;
  submitLabel: string;
  buttonClass?: string;
  doneTitle: string;
  doneText: string;
  children: ReactNode;
};

export default function LeadForm({ kind, submitLabel, buttonClass = "btn-green", doneTitle, doneText, children }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, values }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("idle");
      showToast("전송하지 못했어요. 잠시 후 다시 시도해주세요");
    }
  };

  if (status === "done") {
    return (
      <div className="done-msg" style={{ display: "block" }} role="status">
        <div className="ok">✓</div>
        <h4>{doneTitle}</h4>
        <p>{doneText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      {children}
      <button className={`btn ${buttonClass}`} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "전송 중…" : submitLabel}
      </button>
    </form>
  );
}
