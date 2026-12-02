"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error" | "unavailable";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) { setStatus("success"); setEmail(""); }
      else if (res.status === 501) setStatus("unavailable");
      else setStatus("error");
    } catch { setStatus("error"); }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className={`flex ${compact ? "flex-col gap-4" : "flex-col gap-5 sm:flex-row sm:items-end"}`}>
        <div className="flex-1">
          <label htmlFor={`nl-${compact ? "f" : "m"}`} className="sr-only">Email address</label>
          <input
            id={`nl-${compact ? "f" : "m"}`} type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address" autoComplete="email" className="field"
          />
        </div>
        <button type="submit" disabled={status === "loading"} className="btn btn-primary">
          {status === "loading" ? "Sending…" : <>Subscribe <ArrowRight size={14} /></>}
        </button>
      </div>
      <p role="status" className="mt-4 min-h-[1.25rem] text-xs text-silver">
        {status === "success" && "Thank you — you're subscribed."}
        {status === "unavailable" && "Newsletter signup isn't connected yet, so nothing was saved. (Owner: set NEWSLETTER_WEBHOOK_URL.)"}
        {status === "error" && "Something went wrong. Please check your email address and try again."}
      </p>
    </form>
  );
}
