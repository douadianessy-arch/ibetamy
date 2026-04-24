"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#how-it-works", label: "Comment ça marche" },
  { href: "#trust", label: "Sécurité" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/50 bg-white/70 px-5 py-2.5 shadow-soft backdrop-blur-xl">
        <Link href="/" aria-label="Retour à l'accueil" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-900"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/auth/login" className="btn-ghost">
            Se connecter
          </Link>
          <Link href="/auth/register" className="btn-primary text-sm px-5 py-2.5">
            Commencer
          </Link>
        </div>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink-100 bg-white md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden px-4 transition-[max-height,opacity] duration-300 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="rounded-2xl border border-white/60 bg-white/80 p-2 shadow-soft backdrop-blur-xl">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-ink-800 hover:bg-ink-50"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 p-2 pt-3">
            <Link href="/auth/login" className="btn-secondary flex-1 justify-center text-sm">
              Se connecter
            </Link>
            <Link href="/auth/register" className="btn-primary flex-1 justify-center text-sm">
              Commencer
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
