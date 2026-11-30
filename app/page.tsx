const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#project", label: "Project" },
  { href: "#skills", label: "Skills" },
];

const projectFeatures = [
  "Secure and straightforward digital vote casting",
  "Clean, intuitive interface built for voter interaction",
  "Structured digital logs for every vote submission",
  "Automatic vote counting with instant results",
];

const skills = [
  {
    name: "Python Programming",
    description:
      "My primary language for building small, practical applications from idea to working software.",
    icon: <TerminalIcon className="size-5" />,
  },
  {
    name: "Computer Fundamentals",
    description:
      "A solid foundation in the core concepts behind how software and computer systems work.",
    icon: <CpuIcon className="size-5" />,
  },
  {
    name: "Data Structures",
    description:
      "Thinking carefully about how data is stored, organized and accessed inside a program.",
    icon: <LayersIcon className="size-5" />,
  },
  {
    name: "Problem Solving",
    description:
      "Breaking complex problems into clear, testable steps and iterating until they are solved.",
    icon: <BulbIcon className="size-5" />,
  },
];

const facts = [
  { label: "Degree", value: "BCS" },
  { label: "Passing year", value: "2026" },
  { label: "University", value: "MGM University" },
  { label: "Core language", value: "Python" },
  { label: "Status", value: "Open to opportunities", live: true },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Utkarsh Santosh Modhekar — home"
          >
            <span className="grid size-9 place-items-center rounded-full border border-accent/25 bg-accent/10 font-mono text-xs font-semibold text-accent">
              US
            </span>
            <span className="text-sm font-medium tracking-tight">
              Utkarsh <span className="text-muted">Modhekar</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download
              className="hidden h-9 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium transition-colors hover:border-white/30 hover:bg-white/5 sm:inline-flex"
            >
              Resume
              <DownloadIcon className="size-3.5" />
            </a>

            <details className="group relative md:hidden">
              <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/5 [&::-webkit-details-marker]:hidden">
                <MenuIcon className="size-5" />
                <span className="sr-only">Toggle menu</span>
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.9rem)] w-60 rounded-2xl border border-white/10 bg-[#0d0d10] p-2 shadow-2xl">
                <nav className="flex flex-col" aria-label="Mobile">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="rounded-xl px-4 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="/resume.pdf"
                    download
                    className="mt-1 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
                  >
                    Download resume
                    <DownloadIcon className="size-4" />
                  </a>
                </nav>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
            <div className="absolute left-1/2 top-[-14rem] h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[130px]" />
          </div>

          <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <p
                className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2.5 pr-4 text-xs tracking-wide text-muted"
                style={{ animationDelay: "0ms" }}
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Open to internships &amp; entry-level roles
              </p>

              <h1
                className="animate-fade-up mt-7 text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
                style={{ animationDelay: "80ms" }}
              >
                Utkarsh Santosh
                <br />
                <span className="text-muted">Modhekar</span>
                <span className="text-accent">.</span>
              </h1>

              <p
                className="animate-fade-up mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
                style={{ animationDelay: "140ms" }}
              >
                <span>BCS Student</span>
                <span className="text-accent/50">/</span>
                <span>Python Developer</span>
                <span className="text-accent/50">/</span>
                <span>Problem Solver</span>
              </p>

              <p
                className="animate-fade-up mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
                style={{ animationDelay: "200ms" }}
              >
                A computer science student from the class of 2026, building clean,
                reliable software with Python — and looking for a team where I can
                learn fast, contribute meaningfully and grow.
              </p>

              <div
                className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "260ms" }}
              >
                <a
                  href="#project"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#08080a] transition-colors hover:bg-white"
                >
                  View my work
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:border-white/30 hover:bg-white/5"
                >
                  Download resume
                  <DownloadIcon className="size-4" />
                </a>
              </div>

              <div
                className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.06] pt-6 text-sm text-muted"
                style={{ animationDelay: "320ms" }}
              >
                <a
                  href="mailto:utkarshmodhekar01@gmail.com"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <MailIcon className="size-4 text-accent/70 transition-colors group-hover:text-accent" />
                  utkarshmodhekar01@gmail.com
                </a>
                <a
                  href="tel:9322998141"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <PhoneIcon className="size-4 text-accent/70 transition-colors group-hover:text-accent" />
                  93229 98141
                </a>
              </div>
            </div>

            <div
              className="animate-fade-up relative mx-auto w-full max-w-md"
              style={{ animationDelay: "220ms" }}
            >
              <div
                aria-hidden="true"
                className="absolute -inset-10 rounded-full bg-accent/[0.06] blur-3xl"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/10" />
                    <span className="size-2.5 rounded-full bg-white/[0.07]" />
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    available
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/20 via-accent/5 to-transparent">
                      <span className="text-2xl font-semibold tracking-tight text-accent">
                        US
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold tracking-tight">
                        Utkarsh Modhekar
                      </p>
                      <p className="mt-0.5 text-sm text-muted">
                        BCS · Class of 2026
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-1.5 rounded-xl border border-white/5 bg-black/30 p-4 font-mono text-xs leading-6">
                    <p>
                      <span className="text-accent">$</span>{" "}
                      <span className="text-white/70">python voting_machine.py</span>
                    </p>
                    <p className="text-emerald-300/80">✓ vote recorded securely</p>
                    <p className="pt-2">
                      <span className="text-accent">$</span>{" "}
                      <span className="text-white/70">python results.py</span>
                    </p>
                    <p className="text-white/50">→ results tallied instantly</p>
                  </div>

                  <div className="mt-6 grid grid-cols-3 divide-x divide-white/5 rounded-xl border border-white/5 bg-white/[0.02]">
                    {[
                      ["2026", "Graduating"],
                      ["BCS", "Degree"],
                      ["Python", "Core stack"],
                    ].map(([value, label]) => (
                      <div key={label} className="px-3 py-3.5 text-center">
                        <p className="text-sm font-semibold tracking-tight">{value}</p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 top-24 hidden items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-3.5 py-2 text-xs text-muted shadow-xl sm:flex">
                <span className="size-1.5 rounded-full bg-accent" />
                Problem solver
              </div>
              <div className="absolute -left-4 bottom-28 hidden items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-3.5 py-2 font-mono text-xs text-muted shadow-xl sm:flex">
                <span className="text-accent">Py</span>
                Python
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-6">
            <SectionHeading
              index="01"
              label="About"
              title="Curious by default, practical by choice."
            />

            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <p className="max-w-2xl text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl sm:leading-relaxed">
                  I enjoy turning ideas into working software — from{" "}
                  <span className="text-accent">clean, simple interfaces</span> to
                  the <span className="text-accent">automation running behind them</span>.
                </p>
                <div className="mt-9 max-w-xl space-y-5 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  <p>
                    My objective is to join a reputed organization where I can apply my
                    technical knowledge, sharpen my skills, and contribute effectively to
                    the growth of the team.
                  </p>
                  <p>
                    I am completing my Bachelor of Computer Science at G. Y. Patharikar
                    College of CS &amp; IT, MGM University. Alongside my coursework, I have
                    built an online voting system in Python that handles the complete flow:
                    casting a vote, recording it digitally, and publishing the result.
                  </p>
                </div>
              </div>

              <div className="self-start rounded-2xl border border-white/10 bg-white/[0.02] p-2">
                <dl className="divide-y divide-white/[0.06]">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-center justify-between gap-6 px-4 py-3.5"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {fact.label}
                      </dt>
                      <dd className="flex items-center gap-2 text-right text-sm font-medium">
                        {fact.live && (
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                        )}
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section
          id="education"
          className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <SectionHeading
              index="02"
              label="Education"
              title="A foundation in computer science."
            />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-accent/[0.06] blur-3xl"
              />
              <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-start">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent">
                      <CapIcon className="size-5" />
                    </span>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                      Bachelor of Computer Science
                    </p>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                    G. Y. Patharikar College of CS &amp; IT
                  </h3>
                  <p className="mt-2 text-muted">MGM University</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["BCS", "Computer Science", "Class of 2026"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 rounded-2xl border border-accent/20 bg-accent/[0.05] px-8 py-6 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    Passing year
                  </p>
                  <p className="mt-2 text-4xl font-semibold tracking-tight">2026</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="project"
          className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <SectionHeading
              index="03"
              label="Project"
              title="Selected academic work."
              description="One project, built end to end — from the interface a voter sees to the logic that counts the result."
            />

            <article className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] lg:grid-cols-2">
              <div className="p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Academic Project
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted">
                    Python
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Voting Machine
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Online Voting System
                </p>

                <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  A Python-based online voting system that lets users cast their vote
                  through a clean, user-friendly interface. It automates record handling
                  and result tallying, so every submission is logged and counted without
                  manual work.
                </p>

                <ul className="mt-7 space-y-3">
                  {projectFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                        <CheckIcon className="size-3" />
                      </span>
                      <span className="leading-6 text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative flex items-center justify-center border-t border-white/5 p-8 sm:p-12 lg:border-l lg:border-t-0">
                <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
                  <div className="bg-grid absolute inset-0 opacity-40" />
                  <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
                </div>

                <div className="relative w-full max-w-sm">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0e]/95 shadow-2xl shadow-black/50 backdrop-blur">
                    <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                      <span className="flex items-center gap-2 text-xs text-muted">
                        <LockIcon className="size-3.5 text-accent" />
                        Secure ballot
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
                        Preview
                      </span>
                    </div>

                    <div className="space-y-2.5 p-5">
                      {["Candidate A", "Candidate B", "Candidate C"].map(
                        (candidate, index) => (
                          <div
                            key={candidate}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
                              index === 0
                                ? "border-accent/30 bg-accent/[0.06]"
                                : "border-white/5 bg-white/[0.02]"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`grid size-4 place-items-center rounded-full border ${
                                  index === 0
                                    ? "border-accent"
                                    : "border-white/20"
                                }`}
                              >
                                {index === 0 && (
                                  <span className="size-2 rounded-full bg-accent" />
                                )}
                              </span>
                              <span className="text-sm">{candidate}</span>
                            </div>
                            {index === 0 && (
                              <CheckIcon className="size-4 text-accent" />
                            )}
                          </div>
                        ),
                      )}
                    </div>

                    <div className="px-5 pb-5">
                      <div className="grid h-10 place-items-center rounded-lg bg-accent text-sm font-semibold text-[#08080a]">
                        Cast vote
                      </div>
                      <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                        One vote · Instant results
                      </p>
                    </div>
                  </div>

                  <div className="absolute -bottom-4 right-3 flex items-center gap-2 rounded-xl border border-accent/20 bg-[#101014] px-3 py-2 text-xs shadow-xl">
                    <span className="grid size-5 place-items-center rounded-full bg-accent/15 text-accent">
                      <CheckIcon className="size-3" />
                    </span>
                    Vote recorded
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <SectionHeading
              index="04"
              label="Skills"
              title="The tools I am building with."
              description="A growing toolkit grounded in the fundamentals of computer science."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-white/[0.04]"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                      {skill.icon}
                    </span>
                    <span className="font-mono text-xs text-white/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold tracking-tight">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-8 sm:p-12 lg:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-accent/[0.08] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="bg-grid pointer-events-none absolute inset-0 opacity-30"
              />

              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  05 — Contact
                </p>

                <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                  <div>
                    <h2 className="max-w-xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                      Let’s build something{" "}
                      <span className="text-accent">together.</span>
                    </h2>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                      I am looking for an opportunity where I can apply my technical
                      knowledge, learn from a strong team, and contribute to real work.
                      If that sounds like a fit, my inbox is open.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <a
                      href="mailto:utkarshmodhekar01@gmail.com"
                      className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#08080a] transition-colors hover:bg-white"
                    >
                      Email me
                      <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href="/resume.pdf"
                      download
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:border-white/30 hover:bg-white/5"
                    >
                      Download resume
                      <DownloadIcon className="size-4" />
                    </a>
                  </div>
                </div>

                <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
                  <a
                    href="mailto:utkarshmodhekar01@gmail.com"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-accent/30 hover:bg-white/[0.04]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <MailIcon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        Email
                      </span>
                      <span className="mt-1 block break-all text-sm font-medium">
                        utkarshmodhekar01@gmail.com
                      </span>
                    </span>
                    <ArrowUpRightIcon className="ml-auto size-4 shrink-0 text-white/30 transition-colors group-hover:text-accent" />
                  </a>

                  <a
                    href="tel:9322998141"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-accent/30 hover:bg-white/[0.04]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <PhoneIcon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        Phone
                      </span>
                      <span className="mt-1 block text-sm font-medium">
                        93229 98141
                      </span>
                    </span>
                    <ArrowUpRightIcon className="ml-auto size-4 shrink-0 text-white/30 transition-colors group-hover:text-accent" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
          <p>© 2026 Utkarsh Santosh Modhekar</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
            Built with Next.js &amp; Tailwind CSS
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUpIcon className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </>
  );
}

function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          {index} — {label}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-sm text-sm leading-6 text-muted">{description}</p>
      )}
    </div>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function CapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m22 10-10-5L2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
    </svg>
  );
}

function TerminalIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m4 17 6-6-6-6" />
      <path d="M12 19h8" />
    </svg>
  );
}

function CpuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 2v2" />
      <path d="M15 2v2" />
      <path d="M9 20v2" />
      <path d="M15 20v2" />
      <path d="M2 9h2" />
      <path d="M2 15h2" />
      <path d="M20 9h2" />
      <path d="M20 15h2" />
    </svg>
  );
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}

function BulbIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" />
    </svg>
  );
}
