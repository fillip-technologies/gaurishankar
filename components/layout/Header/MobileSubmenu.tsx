"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";

import type { HeaderLink } from "./header.types";

type MobileSubmenuProps = {
  label: string;
  items: HeaderLink[];
  onNavigate: () => void;
};

export function MobileSubmenu({ label, items, onNavigate }: MobileSubmenuProps) {
  const pathname = usePathname();
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(() => items.some((item) => item.href === pathname));

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium text-[var(--color-primary-text)] transition hover:bg-[var(--color-soft-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          size={18}
          className={`transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <ul id={panelId} hidden={!isOpen} className="mb-2 ml-3 border-l border-[var(--color-accent-gold)] pl-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={pathname === item.href ? "page" : undefined}
              className="block px-3 py-2.5 text-base text-[var(--color-primary-text)] hover:bg-[var(--color-soft-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent-gold)] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--color-temple-maroon)]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
