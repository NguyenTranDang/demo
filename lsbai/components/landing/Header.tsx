"use client";

import { businessConfig } from "@/config/business";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/10 bg-paper/95 backdrop-blur">
      <div className="container-wide flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-slate-900 font-display text-sm font-semibold text-paper">
            {businessConfig.logoInitials}
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
            {businessConfig.businessName}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-copper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${businessConfig.businessPhone}`}
            className="hidden text-sm font-semibold text-slate-800 hover:text-copper sm:block"
          >
            {businessConfig.businessPhoneDisplay}
          </a>
          <a
            href="#estimate"
            className="rounded-sm bg-copper px-4 py-2.5 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-copper-dark"
          >
            {businessConfig.primaryCta}
          </a>
        </div>
      </div>
    </header>
  );
}
