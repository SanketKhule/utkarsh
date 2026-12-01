import Image from "next/image";
import { Marquee } from "./Marquee";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CodeIcon,
  SparklesIcon,
} from "./icons";

const marqueeItems = [
  "Python",
  "Problem Solving",
  "Data Structures",
  "Computer Fundamentals",
  "Class of 2026",
  "Always Learning",
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-[72px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-[24%] size-[44rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[150px]" />
        <div className="absolute right-[8%] top-[16%] size-72 rounded-full bg-white/[0.04] blur-[110px]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-7.25rem)] w-full max-w-[1400px] flex-col px-5 pt-6 sm:px-8 sm:pt-9">
        <div className="animate-fade-up flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2.5 pr-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
          </span>

          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted sm:block">
            Portfolio / 2026
          </span>

          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:block">
            BCS · Class of 2026
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-4 text-center sm:py-6">
          <h1
            className="animate-fade-up select-none text-[clamp(3.2rem,14.5vw,12.5rem)] font-semibold leading-[0.82] tracking-[-0.055em]"
            style={{ animationDelay: "60ms" }}
          >
            PORT<span className="text-outline">FOLIO</span>
          </h1>

          <p
            className="animate-fade-up mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-base text-muted sm:mt-7 sm:text-lg"
            style={{ animationDelay: "140ms" }}
          >
            <span>Software</span>
            <em className="font-serif text-2xl italic leading-none text-foreground sm:text-3xl">
              Developer
            </em>
            <span>&amp; Python Enthusiast</span>
          </p>

          <div
            className="animate-fade-up mt-7 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <a
              href="#projects"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#09090a] transition-colors hover:bg-white"
            >
              View my work
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:border-white/30 hover:bg-white/[0.05]"
            >
              Get in touch
            </a>
          </div>

          <div className="relative mt-5 flex w-full max-w-[46rem] items-end justify-center sm:mt-6">
            <div
              aria-hidden="true"
              className="absolute bottom-[10%] h-[68%] w-[min(80%,32rem)] rounded-full bg-accent/[0.12] blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[18%] left-1/2 size-[clamp(240px,32vh,400px)] -translate-x-1/2 rounded-full border border-accent/20"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[25%] left-1/2 size-[clamp(170px,24vh,300px)] -translate-x-1/2 rounded-full border border-dashed border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-1/2 h-5 w-44 -translate-x-1/2 rounded-[50%] bg-black/60 blur-xl"
            />

            <Image
              src="/portrait.png"
              alt="Utkarsh Santosh Modhekar in a dark suit"
              width={1122}
              height={1402}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 640px) 82vw, 540px"
              className="animate-fade-up relative z-10 h-[clamp(250px,40vh,500px)] w-auto object-contain drop-shadow-[0_30px_70px_rgba(0,0,0,0.65)]"
              style={{ animationDelay: "300ms" }}
            />

            <div className="animate-fade-up absolute -right-2 top-0 z-20 hidden size-28 lg:block">
              <svg
                viewBox="0 0 120 120"
                className="size-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="hero-ring"
                    d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                  />
                </defs>
                <text
                  className="fill-accent font-mono text-[8px] uppercase"
                  style={{ letterSpacing: "0.32em" }}
                >
                  <textPath href="#hero-ring">
                    OPEN TO WORK · KEEP BUILDING ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center">
                <SparklesIcon className="size-5 text-accent" />
              </span>
            </div>

            <div className="animate-fade-up absolute bottom-[30%] right-[1%] z-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101013]/90 px-4 py-3 shadow-xl backdrop-blur sm:flex">
              <span className="grid size-9 place-items-center rounded-xl bg-accent/10 text-accent">
                <CodeIcon className="size-4" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold leading-tight">
                  Python
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Core stack
                </span>
              </span>
            </div>

            <span
              className="animate-fade-up absolute bottom-[24%] left-0 z-20 hidden -rotate-6 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-[#09090a] shadow-[0_16px_44px_rgba(201,247,93,0.18)] md:flex"
              style={{ animationDelay: "420ms" }}
            >
              <span className="size-1.5 rounded-full bg-[#09090a]" />
              Ready to build
            </span>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-4 border-t border-white/[0.07] py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Scroll to explore
            <ArrowDownIcon className="size-4 text-accent transition-transform group-hover:translate-y-0.5" />
          </a>
          <span className="hidden text-white/20 md:inline">© 2026 — Utkarsh</span>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Selected work
            <ArrowUpRightIcon className="size-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <div className="relative border-y border-accent-deep/40 bg-accent text-[#09090a]">
        <Marquee
          items={marqueeItems}
          duration={30}
          className="py-3.5"
          itemClassName="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-sm"
          separator="✳"
        />
      </div>
    </section>
  );
}
