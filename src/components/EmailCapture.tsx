// src/components/EmailCapture.tsx
"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { track } from "@/lib/analytics";

export default function EmailCapture() {
  const t = useTranslations("emailCapture");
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
        {t("title")}
      </h3>
      <p className="text-sm text-ink-soft mb-4">
        {t("description")}
      </p>

      {status === "done" ? (
        <p className="text-sm font-semibold text-violet">
          {t("success")}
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
            placeholder={t("placeholder")}
            aria-label={t("emailLabel")}
            className="flex-1 rounded-pill border-2 border-line px-4 py-2 text-sm text-ink focus:outline-none focus:border-violet"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-pill bg-violet text-white text-sm font-bold px-5 py-2 hover:bg-violet-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "loading" ? t("sending") : t("notify")}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="text-xs text-ink-soft mt-2">
          {t("error")}
        </p>
      )}
    </div>
  );
}
