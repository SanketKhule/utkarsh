import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { ArrowUpRightIcon } from "./icons";

const steps = [
  {
    index: "01",
    label: "A clear direction",
    title: "Imagine.",
    copy: "Start with the problem. Understand what actually needs to exist before writing a single line of code.",
  },
  {
    index: "02",
    label: "Thoughtfully built",
    title: "Engineer.",
    copy: "Build in small, clear steps — readable logic, honest trade-offs and room to improve later.",
  },
  {
    index: "03",
    label: "Something real",
    title: "Launch.",
    copy: "Test it, refine it, and put something in people’s hands that genuinely works.",
  },
];

export function Process() {
  return (
    <section className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <Reveal>
            <SectionLabel index="02" label="How I work" />
            <h2 className="mt-6 max-w-3xl text-balance text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              From idea to something{" "}
              <em className="font-serif italic text-accent">real.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-sm leading-7 text-muted lg:justify-self-end lg:pb-2">
              Three steps I keep coming back to — whether it’s a small Python
              script or a complete application.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.index} delay={index * 90}>
              <article className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/[0.04] sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -bottom-6 right-4 select-none text-[7rem] font-semibold leading-none tracking-tighter text-white/[0.035] transition-colors duration-300 group-hover:text-accent/[0.06]"
                >
                  {step.index}
                </span>

                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                      {step.index}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      {step.label}
                    </p>
                  </div>
                  <span className="grid size-9 place-items-center rounded-full border border-white/10 text-muted transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                <h3 className="mt-12 text-3xl font-semibold tracking-tight sm:text-[2rem]">
                  {step.title.slice(0, -1)}
                  <span className="text-accent">.</span>
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                  {step.copy}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
