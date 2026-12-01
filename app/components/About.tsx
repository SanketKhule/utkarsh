import Image from "next/image";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GraduationCapIcon,
} from "./icons";

const facts = [
  { label: "Degree", value: "BCS" },
  { label: "University", value: "MGM University" },
  { label: "Graduating", value: "2026" },
  { label: "Core language", value: "Python" },
  { label: "Focus", value: "Problem solving" },
  { label: "Status", value: "Open to opportunities", live: true },
];

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="01" label="About" />
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(201,247,93,0.16),transparent_58%)]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-10 top-10 select-none text-[11rem] font-semibold leading-none tracking-tighter text-white/[0.03]"
              >
                US
              </span>

              <div className="relative aspect-[4/5]">
                <div
                  aria-hidden="true"
                  className="absolute bottom-[16%] left-1/2 size-56 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-[8%] left-1/2 h-[62%] w-[68%] -translate-x-1/2 rounded-full border border-accent/15"
                />
                <Image
                  src="/portrait.png"
                  alt="Utkarsh Modhekar walking in a dark suit"
                  fill
                  sizes="(max-width: 1024px) 85vw, 430px"
                  className="object-contain object-bottom p-5 pb-20"
                />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted backdrop-blur">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Class of 2026
                </span>

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                    Utkarsh / Developer
                  </span>
                  <GraduationCapIcon className="size-4 text-accent" />
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="max-w-2xl text-balance text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                Curious by default,{" "}
                <em className="font-serif italic text-accent">practical</em> by
                choice.
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
                Hey, I’m{" "}
                <strong className="font-semibold text-foreground">Utkarsh.</strong>{" "}
                A computer science student who enjoys turning ideas into working
                software — from{" "}
                <span className="text-foreground">clean, simple logic</span> to the{" "}
                <span className="text-foreground">automation behind it</span>.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-7 max-w-xl space-y-5 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                <p>
                  I’m completing my Bachelor of Computer Science (BCS) at G. Y.
                  Patharikar College of CS &amp; IT, MGM University. My objective
                  is simple: join a team where I can apply what I know, learn
                  quickly from people better than me, and contribute to real work.
                </p>
                <p>
                  Alongside my coursework, I built an online voting system in
                  Python — handling the complete flow from casting a vote to
                  recording it digitally and publishing the result, without any
                  manual counting.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 bg-background px-4 py-4"
                  >
                    <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="flex items-center gap-2 text-right text-sm font-medium">
                      {fact.live && (
                        <span className="relative flex size-1.5">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                        </span>
                      )}
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#09090a] transition-colors hover:bg-white"
                >
                  See my work
                  <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:border-white/30 hover:bg-white/[0.05]"
                >
                  Download resume
                  <DownloadIcon className="size-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
