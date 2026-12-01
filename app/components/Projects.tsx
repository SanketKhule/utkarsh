import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  ShieldIcon,
  SparklesIcon,
} from "./icons";

const candidates = ["Candidate A", "Candidate B", "Candidate C"];

const features = [
  "Secure and straightforward digital vote casting",
  "Clean, intuitive interface built for voter interaction",
  "Structured digital logs for every vote submission",
  "Automatic vote counting with instant results",
];

const results = [
  { name: "Candidate A", percent: 48 },
  { name: "Candidate B", percent: 33 },
  { name: "Candidate C", percent: 19 },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionLabel index="04" label="Selected work" />
            <h2 className="mt-6 text-[clamp(2.8rem,7vw,6rem)] font-semibold uppercase leading-[0.85] tracking-[-0.05em]">
              The <em className="font-serif italic normal-case text-accent">work.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-sm leading-7 text-muted lg:justify-self-end lg:pb-2">
              One complete build so far — designed, coded and tested end to
              end. More are on the way.
            </p>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <article className="mt-12 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                  Academic project
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  01 / Featured
                </span>
              </div>

              <h3 className="mt-6 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Voting Machine
                <span className="text-accent">.</span>
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                Online voting system
              </p>

              <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                A Python-powered online voting system that lets users cast their
                vote through a clean, user-friendly interface. It automates
                record handling and result tallying, so every submission is
                logged and counted without manual work.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                      <CheckIcon className="size-3" />
                    </span>
                    <span className="leading-6 text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
                  Built with
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Python",
                    "Voting logic",
                    "Record handling",
                    "Result automation",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="mailto:utkarshmodhekar01@gmail.com?subject=Question%20about%20the%20Voting%20Machine%20project"
                className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#09090a] transition-colors hover:bg-white"
              >
                Ask me about it
                <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="relative flex min-h-[580px] flex-col items-center justify-center gap-4 overflow-hidden border-t border-white/[0.06] bg-[radial-gradient(circle_at_50%_30%,rgba(201,247,93,0.1),transparent_55%)] p-8 sm:p-12 lg:border-l lg:border-t-0">
              <div
                aria-hidden="true"
                className="bg-grid mask-fade-b absolute inset-0 opacity-30"
              />

              <div className="relative w-full max-w-sm">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d]/95 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur">
                  <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
                    <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      <ShieldIcon className="size-3.5 text-accent" />
                      Secure ballot
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/25">
                      Session 0426
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Choose one candidate</p>
                      <span className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
                        1 / 1
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {candidates.map((candidate, index) => (
                        <div
                          key={candidate}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
                            index === 0
                              ? "border-accent/35 bg-accent/[0.07]"
                              : "border-white/[0.06] bg-white/[0.02]"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`grid size-4 place-items-center rounded-full border ${
                                index === 0
                                  ? "border-accent"
                                  : "border-white/25"
                              }`}
                            >
                              {index === 0 && (
                                <span className="size-2 rounded-full bg-accent" />
                              )}
                            </span>
                            <span className="text-sm">{candidate}</span>
                          </span>
                          {index === 0 && (
                            <CheckIcon className="size-4 text-accent" />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid h-10 place-items-center rounded-xl bg-accent text-sm font-semibold text-[#09090a]">
                      Cast vote
                    </div>
                    <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-white/25">
                      One voter · One vote · Logged
                    </p>
                  </div>
                </div>

              </div>

              <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#0f0f12]/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    <CheckIcon className="size-3 text-accent" />
                    Live tally
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    live
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {results.map((result, index) => (
                    <div key={result.name}>
                      <div className="flex items-center justify-between text-[10px] text-muted">
                        <span>{result.name}</span>
                        <span className="font-mono">{result.percent}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${
                            index === 0 ? "bg-accent" : "bg-white/35"
                          }`}
                          style={{ width: `${result.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 border-t border-white/[0.06] pt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">
                  Vote recorded automatically · Instant tally
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Reveal>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:border-accent/25 hover:bg-white/[0.04] sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                  02 / Side build
                </span>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-300">
                  Live
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                This portfolio
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                Designed and built from scratch to present my work, skills and
                journey — a place to keep learning in public.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Next.js", "React", "TypeScript", "Tailwind CSS"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-6 rounded-xl border border-white/[0.06] bg-black/30 p-4 font-mono text-[10px] leading-5 text-white/40">
                <p>
                  <span className="text-accent">const</span> next ={" "}
                  <span className="text-white/65">&quot;keep building&quot;</span>;
                </p>
                <p>
                  <span className="text-accent">export default</span> next;
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={90}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:border-accent/25 hover:bg-white/[0.04] sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                  03 / In progress
                </span>
                <SparklesIcon className="size-4 text-accent" />
              </div>

              <div className="mt-8 flex items-center gap-5">
                <span className="grid size-16 shrink-0 place-items-center rounded-full border border-dashed border-accent/30 bg-accent/[0.04]">
                  <CodeIcon className="size-6 text-accent" />
                </span>
                <h3 className="text-2xl font-semibold tracking-tight">
                  The next build
                </h3>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                I’m going deeper into Python and problem solving right now. The
                next project is already taking shape — and there’s room for one
                more idea on the list.
              </p>

              <a
                href="mailto:utkarshmodhekar01@gmail.com?subject=A%20challenge%20for%20Utkarsh"
                className="group/link mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent transition-colors hover:text-white"
              >
                Suggest a challenge
                <ArrowUpRightIcon className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
