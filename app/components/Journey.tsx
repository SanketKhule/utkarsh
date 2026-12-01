import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { ArrowUpRightIcon, DownloadIcon } from "./icons";

const milestones = [
  {
    meta: "Foundations",
    title: "Python & the fundamentals",
    description:
      "Built a base in Python programming, computer fundamentals and data structures — the tools I keep coming back to when a problem needs solving.",
    tags: ["Python", "CS Fundamentals", "Data Structures"],
  },
  {
    meta: "Academic project",
    title: "Voting Machine",
    description:
      "Designed and built an online voting system in Python with a clean voting interface, digital record keeping and automated result tallying.",
    tags: ["Python", "Voting Logic", "Automation"],
  },
  {
    meta: "2026 · Graduation",
    title: "Bachelor of Computer Science",
    description:
      "G. Y. Patharikar College of CS & IT, MGM University — class of 2026, focused on the core of how software actually works.",
    tags: ["BCS", "MGM University", "Class of 2026"],
  },
  {
    meta: "Now · Open to work",
    title: "The next chapter",
    description:
      "Looking for an internship or entry-level role where I can learn from a strong team, contribute to real work and grow fast.",
    tags: ["Internships", "Entry-level", "Full-time"],
    live: true,
  },
];

export function Journey() {
  return (
    <section
      id="journey"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel index="05" label="Journey" />
              <h2 className="mt-6 text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                The{" "}
                <em className="font-serif italic text-accent">journey.</em>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-muted sm:text-base sm:leading-8">
                A short journey so far — from learning the fundamentals to
                building my first complete application. There’s a lot more to
                come.
              </p>

              <a
                href="/resume.pdf"
                download
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
              >
                Download resume
                <DownloadIcon className="size-4" />
              </a>
            </Reveal>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[5px] top-3 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent"
            />

            <ol className="space-y-4">
              {milestones.map((milestone, index) => (
                <li key={milestone.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute left-[5px] top-8 size-2.5 -translate-x-1/2 rounded-full ring-4 ring-background ${
                      milestone.live ? "bg-accent" : "bg-white/30"
                    }`}
                  />
                  <Reveal delay={index * 70}>
                    <div
                      className={`ml-8 rounded-2xl border p-6 transition-colors duration-300 sm:ml-10 sm:p-7 ${
                        milestone.live
                          ? "border-accent/25 bg-accent/[0.04]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                          {milestone.live && (
                            <span className="relative flex size-1.5">
                              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                            </span>
                          )}
                          {milestone.meta}
                        </p>
                        <span className="font-mono text-[10px] text-white/20">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                        {milestone.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                        {milestone.live && (
                          <a
                            href="#contact"
                            className="group ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-white"
                          >
                            Say hello
                            <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
