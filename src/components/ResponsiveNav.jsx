"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/research", label: "Research" },
  { href: "/software", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/video", label: "Video" },
  { href: "/graphics", label: "Design" },
  { href: "/resume", label: "Résumé" },
];

export default function ResponsiveNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-lg">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-18 max-w-6xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-white hover:text-sky-300">
          Md. Zaed Hassan
        </Link>
        <button type="button" className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-controls="portfolio-nav-links" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <ul id="portfolio-nav-links" className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/10 bg-slate-950 px-5 py-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className={`block rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-white/10 hover:text-sky-300 ${pathname === href ? "text-sky-300" : "text-slate-200"}`}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href="mailto:mdzaedhassansams@gmail.com" className="block rounded-md bg-sky-400 px-4 py-2 text-center text-sm font-bold text-slate-950 transition hover:bg-sky-300">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
