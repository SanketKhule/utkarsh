import Image from "next/image";
import { ArrowUpIcon, ArrowUpRightIcon, DownloadIcon } from "./icons";

const exploreLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
];

const workLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06]">
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-accent">
              Let’s collaborate
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
              Let’s build{" "}
              <em className="font-serif italic text-accent">something.</em>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end lg:pb-2">
            <a
              href="mailto:utkarshmodhekar01@gmail.com"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#09090a] transition-colors hover:bg-white"
            >
              Start a conversation
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
            >
              Download resume
              <DownloadIcon className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3">
              <span className="relative size-10 overflow-hidden rounded-full border border-white/15 bg-white/5">
                <Image
                  src="/avatar.png"
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <span className="text-base font-semibold tracking-tight">
                UTKARSH<span className="text-accent">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              BCS student and Python developer. Open to opportunities and
              thoughtful collaborations.
            </p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Open to work · Class of 2026
            </p>
          </div>

          <FooterColumn label="Explore" links={exploreLinks} />
          <FooterColumn label="Work" links={workLinks} />

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
              Connect
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:utkarshmodhekar01@gmail.com"
                  className="break-all text-muted transition-colors hover:text-accent"
                >
                  utkarshmodhekar01@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:9322998141"
                  className="text-muted transition-colors hover:text-accent"
                >
                  93229 98141
                </a>
              </li>
              <li>
                <a
                  href="/resume.pdf"
                  download
                  className="text-muted transition-colors hover:text-accent"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Utkarsh Santosh Modhekar. All rights reserved.</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
            Designed &amp; built with Next.js, React &amp; Tailwind CSS
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUpIcon className="size-4 text-accent transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-2 select-none overflow-hidden"
      >
        <p className="-mb-[3.5vw] text-center text-[19vw] font-semibold leading-[0.75] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]">
          UTKARSH
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
        {label}
      </p>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
