// src/components/EmailCapture.tsx
"use client";

import { useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/email/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        track("email_signup");
        setStatus("done");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-xl mx-auto text-center">
      <h3 className="font-heading font-bold text-ink mb-1">
        Free worksheet updates
      </h3>
      <p className="text-sm text-ink-soft mb-4">
        We&apos;re building new free worksheets and tools. Leave your email and
        we&apos;ll let you know when they&apos;re ready.
      </p>

      {status === "done" ? (
        <p className="text-sm font-semibold text-violet">
          Thanks — we&apos;ll email you when it&apos;s ready.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com"
            className="flex-1 rounded-pill border-2 border-line px-4 py-2 text-sm text-ink focus:outline-none focus:border-violet"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-pill bg-violet text-white text-sm font-bold px-5 py-2 hover:bg-violet-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "Sending..." : "Notify me"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="text-xs text-ink-soft mt-2">
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  );
}