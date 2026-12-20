"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Institutions", href: "/institutions" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 bg-[var(--navy)] text-white">
      <div className="container flex min-h-[84px] items-center justify-between gap-8">
        <Link href="/" aria-label="NEXLIB home" className="flex shrink-0 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center" aria-hidden="true">
            <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none">
              <path d="M5 31V8l21 23V8" stroke="#fff" strokeWidth="5" strokeLinejoin="miter" />
              <path d="M26 31V8h9v23" stroke="#087F68" strokeWidth="5" strokeLinejoin="miter" />
              <circle cx="31" cy="4" r="3" fill="#D5A64B" />
            </svg>
          </span>
          <span className="text-[1.65rem] font-bold tracking-[-0.06em]">NEXLIB</span>
          <span className="ml-2 hidden border-l border-white/35 pl-5 text-[0.65rem] font-semibold uppercase leading-[1.45] tracking-[0.16em] text-white/75 sm:block">
            A NEXTAR<br />PRODUCT
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/request-demo"
            className="inline-flex min-h-12 items-center justify-center bg-[var(--accent)] px-5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[var(--accent-strong)]"
          >
            Request a demo <span className="ml-2" aria-hidden="true">↗</span>
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-white lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-white/15 bg-[var(--navy)] px-4 py-4 lg:hidden">
          <div className="container flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-white/10 text-sm font-semibold"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request-demo"
              onClick={() => setOpen(false)}
              className="mt-4 flex min-h-12 items-center justify-center bg-[var(--accent)] px-5 text-sm font-bold text-white"
            >
              Request a demo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
