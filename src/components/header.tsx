"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks, site, telLink } from "@/lib/site";
import { Logo } from "./logo";

export function Header({ overGreen = false }: { overGreen?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const light = overGreen && !scrolled && !open;

  return (
    <header
      data-place="header"
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        light ? "text-white" : "bg-white text-green"
      }`}
    >
      <div className="wrap flex h-18 items-center gap-3 sm:gap-6">
        <Link href="/" aria-label="FamBest home" className="shrink-0 xl:mr-4">
          <Logo className="h-auto w-[148px]" />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 xl:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-cta={`menu: ${l.label}`}
              className={`font-semibold underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-current ${
                light ? "" : "text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/#order"
            data-cta="order"
            className={`btn min-h-11! px-4! text-base! sm:px-5! ${
              light ? "bg-white text-green hover:bg-butter hover:text-forest" : "bg-green text-white hover:bg-forest"
            }`}
          >
            Order
          </Link>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className={`-mr-2 flex h-11 items-center px-2 font-bold lg:mr-0 lg:rounded-full lg:px-5 xl:hidden ${
              light ? "lg:bg-forest" : ""
            }`}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] bg-white transition-[opacity,transform] duration-250 ease-out-strong xl:hidden ${
          open ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-col gap-1 pt-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-cta={`menu: ${l.label}`}
              onClick={() => setOpen(false)}
              className="py-3 font-display text-3xl font-bold text-forest"
            >
              {l.label}
            </Link>
          ))}
          <a href={telLink} className="textlink mt-6 self-start text-lg">
            Call {site.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
