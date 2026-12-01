import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { PlusIcon } from "./icons";

const services = [
  {
    title: "Python Development",
    short: "From idea to working software.",
    description:
      "Writing clear, practical Python programs that solve real problems — from the first line of logic to a result you can actually use.",
    tags: ["Python", "OOP basics", "File handling", "Automation"],
  },
  {
    title: "Computer Fundamentals",
    short: "How software actually works.",
    description:
      "A solid grounding in the concepts behind software and computer systems — the why underneath the code, not just the syntax.",
    tags: ["Core CS", "System basics", "Digital logic"],
  },
  {
    title: "Data Structures",
    short: "Organised data, better programs.",
    description:
      "Thinking carefully about how data is stored, organised and accessed — and choosing the simplest structure that fits the problem.",
    tags: ["Arrays", "Stacks", "Queues", "Searching", "Sorting"],
  },
  {
    title: "Problem Solving",
    short: "Small steps, solved problems.",
    description:
      "Breaking complex problems into clear, testable steps and iterating until they are genuinely solved — not just made to compile.",
    tags: ["Logic building", "Debugging", "Step-by-step thinking"],
  },
  {
    title: "Always Learning",
    short: "This portfolio is the latest proof.",
    description:
      "Currently exploring modern web development. This site was designed and built from scratch with Next.js, React and Tailwind CSS.",
    tags: ["HTML", "CSS", "JavaScript", "Next.js", "Tailwind CSS"],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 -z-10 size-[26rem] rounded-full bg-accent/[0.05] blur-[120px]"
      />

      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionLabel index="03" label="Services" />
            <h2 className="mt-6 text-[clamp(3rem,8vw,7rem)] font-semibold uppercase leading-[0.84] tracking-[-0.05em]">
              What I can
              <br />
              <em className="font-serif italic normal-case text-accent">do.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-sm leading-7 text-muted lg:justify-self-end lg:pb-3">
              The toolkit behind my work — grounded in computer science
              fundamentals and built around one language I genuinely enjoy:
              Python.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-white/10">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 60}>
              <details
                className="group border-b border-white/10"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 sm:gap-6 sm:py-7">
                  <span className="w-7 shrink-0 font-mono text-[10px] tracking-[0.2em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl md:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="hidden w-60 text-sm text-muted lg:block">
                    {service.short}
                  </p>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-muted transition duration-300 group-hover:border-accent/40 group-hover:text-accent group-open:rotate-45 group-open:border-accent/50 group-open:bg-accent/10 group-open:text-accent">
                    <PlusIcon className="size-4" />
                  </span>
                </summary>

                <div className="grid gap-6 pb-8 pl-11 sm:pl-[3.4rem] lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:pr-16">
                  <p className="max-w-2xl text-sm leading-7 text-muted">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
            Still learning · still shipping · always improving
          </p>
        </Reveal>
      </div>
    </section>
  );
}
