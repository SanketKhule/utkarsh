import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import {
  ArrowUpRightIcon,
  FileIcon,
  MailIcon,
  PhoneIcon,
} from "./icons";

const channels = [
  {
    label: "Email",
    value: "utkarshmodhekar01@gmail.com",
    href: "mailto:utkarshmodhekar01@gmail.com",
    icon: MailIcon,
  },
  {
    label: "Phone",
    value: "93229 98141",
    href: "tel:9322998141",
    icon: PhoneIcon,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
    icon: FileIcon,
    download: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 -z-10 size-[30rem] rounded-full bg-accent/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 size-[24rem] rounded-full bg-white/[0.03] blur-[120px]"
      />

      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="06" label="Contact" />
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                Get in{" "}
                <em className="font-serif italic text-accent">touch.</em>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
                Have an opportunity, a project, or just a question? I’d love to
                hear from you. I’m currently open to internships and entry-level
                roles where I can learn and contribute.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-9 space-y-3">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      {...(channel.download ? { download: true } : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-accent/30 hover:bg-white/[0.04] sm:p-5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                          {channel.label}
                        </span>
                        <span className="mt-1 block break-all text-sm font-medium">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRightIcon className="ml-auto size-4 shrink-0 text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Available for opportunities
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-6 sm:p-8">
              <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold tracking-tight">
                    Send a message
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Opens your email app
                  </p>
                </div>
                <span className="grid size-10 place-items-center rounded-full border border-accent/25 bg-accent/10 text-accent">
                  <MailIcon className="size-4" />
                </span>
              </div>

              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
