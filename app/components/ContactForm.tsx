"use client";

import { useState } from "react";
import { SendIcon } from "./icons";

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-white/25 focus:border-accent/50 focus:bg-white/[0.05]";

const labelClasses =
  "mb-2 block font-mono text-[9px] uppercase tracking-[0.2em] text-muted";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name || "someone"}`,
    );
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${email}`,
    );

    window.location.href = `mailto:utkarshmodhekar01@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@example.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell me a little about the opportunity or idea…"
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#09090a] transition-colors hover:bg-white"
      >
        Send message
        <SendIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>

      <p className="text-center text-xs leading-5 text-white/30" aria-live="polite">
        {submitted
          ? "Your email app should be opening. If it doesn’t, email me directly at utkarshmodhekar01@gmail.com."
          : "This opens your email app — no data is stored on this site."}
      </p>
    </form>
  );
}
