"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  CloseIcon,
  SendIcon,
  SparklesIcon,
} from "./icons";

type ChatLink = {
  label: string;
  href: string;
  download?: boolean;
};

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: ChatLink[];
};

const quickQuestions = ["Skills", "The project", "Education", "Contact"];

const initialMessages: Message[] = [
  {
    id: 0,
    from: "bot",
    text: "Hi, I’m UK — Utkarsh’s portfolio guide. Ask me about his skills, project, education or how to reach him.",
  },
];

function getReply(query: string): { text: string; links?: ChatLink[] } {
  const q = query.toLowerCase();

  if (/(project|voting|vote|build|work)/.test(q)) {
    return {
      text: "The featured project is Voting Machine — an online voting system built in Python. It covers the full flow: casting a vote through a clean interface, logging it digitally, and tallying results automatically.",
      links: [{ label: "See the project", href: "#projects" }],
    };
  }

  if (/(skill|python|stack|tech|know|learn)/.test(q)) {
    return {
      text: "Utkarsh works mainly with Python, backed by computer fundamentals, data structures and practical problem solving. He’s also learning modern web development — this site is built with Next.js and Tailwind CSS.",
      links: [{ label: "Explore services", href: "#services" }],
    };
  }

  if (/(education|college|university|study|degree|bcs|mgm)/.test(q)) {
    return {
      text: "He’s completing a Bachelor of Computer Science (BCS) at G. Y. Patharikar College of CS & IT, MGM University — class of 2026.",
      links: [{ label: "Read the journey", href: "#journey" }],
    };
  }

  if (/(contact|email|phone|reach|hire|call|talk|available|intern)/.test(q)) {
    return {
      text: "The fastest way to reach him is email at utkarshmodhekar01@gmail.com, or call 93229 98141. He’s open to internships and entry-level roles.",
      links: [
        { label: "Email Utkarsh", href: "mailto:utkarshmodhekar01@gmail.com" },
        { label: "Call", href: "tel:9322998141" },
      ],
    };
  }

  if (/(resume|cv|pdf)/.test(q)) {
    return {
      text: "The resume is a single-page PDF with his education, academic project and technical skills.",
      links: [{ label: "Download resume", href: "/resume.pdf", download: true }],
    };
  }

  if (/(who|about|yourself|utkarsh|hello|hi|hey|namaste)/.test(q)) {
    return {
      text: "Utkarsh Santosh Modhekar is a BCS student from the class of 2026 who enjoys turning ideas into working software with Python.",
      links: [{ label: "About Utkarsh", href: "#about" }],
    };
  }

  if (/(thank|thanks|great|cool|nice)/.test(q)) {
    return {
      text: "Anytime. If you’d like to talk properly, email is the best place to start: utkarshmodhekar01@gmail.com.",
      links: [{ label: "Say hello", href: "#contact" }],
    };
  }

  return {
    text: "I only know a few things for now. Try asking about skills, the project, education, availability or contact.",
  };
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const nextId = useRef(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    if (window.matchMedia("(min-width: 640px)").matches) {
      inputRef.current?.focus();
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTop = list.scrollHeight;
  }, [messages, typing, open]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, from: "user", text: trimmed },
    ]);
    setInput("");
    setTyping(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const reply = getReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, from: "bot", ...reply },
      ]);
      setTyping(false);
    }, 650);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Portfolio assistant"
          className="fixed bottom-24 right-4 z-[70] flex h-[min(34rem,calc(100svh-8rem))] w-[min(calc(100vw-2rem),24rem)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0e] shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:right-6"
        >
          <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
            <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-accent/40">
              <Image
                src="/avatar.png"
                alt=""
                fill
                sizes="40px"
                className="object-cover"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-tight">
                UK · Portfolio guide
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Quick answers about Utkarsh
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-muted transition-colors hover:border-white/25 hover:text-foreground"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((message) =>
              message.from === "bot" ? (
                <div key={message.id} className="flex items-start gap-2.5">
                  <span className="relative mt-0.5 size-7 shrink-0 overflow-hidden rounded-full border border-white/10">
                    <Image
                      src="/avatar.png"
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </span>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/[0.07] bg-white/[0.04] px-3.5 py-2.5">
                    <p className="text-[13px] leading-5 text-white/80">
                      {message.text}
                    </p>
                    {message.links && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {message.links.map((link) => (
                          <a
                            key={link.href + link.label}
                            href={link.href}
                            {...(link.download ? { download: true } : {})}
                            onClick={() => setOpen(false)}
                            className="group inline-flex items-center gap-1 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent transition-colors hover:bg-accent hover:text-[#09090a]"
                          >
                            {link.label}
                            <ArrowUpRightIcon className="size-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-accent px-3.5 py-2.5 text-[13px] leading-5 text-[#09090a]">
                    {message.text}
                  </div>
                </div>
              ),
            )}

            {typing && (
              <div className="flex items-start gap-2.5">
                <span className="relative mt-0.5 size-7 shrink-0 overflow-hidden rounded-full border border-white/10">
                  <Image
                    src="/avatar.png"
                    alt=""
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </span>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-white/[0.07] bg-white/[0.04] px-3.5 py-3">
                  <span className="size-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-white/40" />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/[0.07] p-3">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => send(question)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/30 hover:text-accent"
                >
                  {question}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <label htmlFor="chat-input" className="sr-only">
                Ask a question
              </label>
              <input
                ref={inputRef}
                id="chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about skills, project…"
                className="h-10 min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 text-[13px] outline-none transition placeholder:text-white/25 focus:border-accent/40 focus:outline-none"
                autoComplete="off"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-[#09090a] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                disabled={!input.trim()}
              >
                <SendIcon className="size-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close portfolio assistant" : "Chat with UK"}
        className="group fixed bottom-5 right-4 z-[70] flex items-center gap-2.5 rounded-full border border-accent/50 bg-accent p-1.5 text-[#09090a] shadow-[0_18px_50px_rgba(201,247,93,0.22)] transition-all hover:bg-white sm:bottom-6 sm:right-6 sm:pr-4"
      >
        <span className="relative size-9 overflow-hidden rounded-full border border-black/20">
          {open ? (
            <span className="grid size-full place-items-center bg-[#09090a] text-accent">
              <CloseIcon className="size-4" />
            </span>
          ) : (
            <Image
              src="/avatar.png"
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          )}
        </span>
        <span className="hidden text-sm font-semibold sm:inline">
          {open ? "Close chat" : "Ask about me"}
        </span>
        {!open && (
          <SparklesIcon className="hidden size-3.5 transition-transform group-hover:rotate-12 sm:block" />
        )}
      </button>
    </>
  );
}
