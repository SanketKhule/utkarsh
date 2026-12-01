"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CloseIcon, DownloadIcon, MenuIcon } from "./icons";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-white/[0.07] bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label="Utkarsh Santosh Modhekar — home"
          onClick={() => setOpen(false)}
        >
          <span className="relative size-10 overflow-hidden rounded-full border border-white/15 bg-white/5 transition-colors group-hover:border-accent/50">
            <Image
              src="/avatar.png"
              alt=""
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            UTKARSH<span className="text-accent">.</span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/[0.05] hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            download
            className="hidden h-10 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent sm:inline-flex"
          >
            Resume
            <DownloadIcon className="size-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/5 lg:hidden"
          >
            {open ? (
              <CloseIcon className="size-5" />
            ) : (
              <MenuIcon className="size-5" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/[0.07] bg-background/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            className="mx-auto flex w-full max-w-[1400px] flex-col gap-1 px-5 py-4 sm:px-8"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base text-muted transition-colors hover:bg-white/[0.05] hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-between rounded-xl border border-accent/25 bg-accent/10 px-4 py-3 text-sm font-medium text-accent"
            >
              Download resume
              <DownloadIcon className="size-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
