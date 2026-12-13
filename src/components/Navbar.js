"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gamepad2, House, Info, DollarSign, CircleHelp, Mail, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home", Icon: House },
  { href: "/about", label: "About", Icon: Info },
  { href: "/pricing", label: "Pricing", Icon: DollarSign },
  { href: "/faq", label: "FAQ", Icon: CircleHelp },
  { href: "/contact", label: "Contact", Icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
      pathname === href
        ? "bg-violet/20 text-accent"
        : "text-muted hover:bg-white/5 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-panel/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-accent">
          <Gamepad2 size={26} aria-hidden="true" />
          GameRoom
        </Link>

        {/* Desktop menu */}
        <nav className="hidden gap-1 md:flex" aria-label="Main">
          {links.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className={linkClass(href)}>
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white hover:bg-white/5 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="grid gap-1 border-t border-line px-5 py-3 md:hidden" aria-label="Mobile">
          {links.map(({ href, label, Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={linkClass(href)}>
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}