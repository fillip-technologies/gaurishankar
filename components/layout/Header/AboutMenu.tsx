"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import type { HeaderLink } from "./header.types";

type AboutMenuProps = {
  label: string;
  items: HeaderLink[];
};

export function AboutMenu({ label, items }: AboutMenuProps) {
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isHovering = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const isSectionActive = items.some((item) => item.href === pathname);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (rootRef.current?.contains(document.activeElement)) {
          buttonRef.current?.focus();
        }
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <li
      ref={rootRef}
      className="relative flex h-full items-center"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          isHovering.current = true;
          setIsOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          isHovering.current = false;
          setIsOpen(false);
        }
      }}
      onBlur={(event) => {
        if (!isHovering.current && !event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        // Hover has already opened the panel, so a mouse click must not close it again.
        onClick={() => setIsOpen((open) => isHovering.current || !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-4 text-sm font-medium transition hover:bg-[color-mix(in_srgb,var(--color-white)_10%,transparent)] hover:text-[var(--color-alert-icon)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)] ${
          isOpen || isSectionActive
            ? "bg-[color-mix(in_srgb,var(--color-white)_12%,transparent)] text-[var(--color-alert-icon)]"
            : "text-[var(--color-white)]"
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          size={15}
          className={`transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={panelId}
        className={`absolute left-0 top-full z-50 min-w-56 border-t-2 border-[var(--color-accent-gold)] bg-[var(--color-warm-ivory)] shadow-[0_28px_60px_color-mix(in_srgb,var(--color-temple-name)_26%,transparent)] transition duration-200 ease-out motion-reduce:transition-none ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="py-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block whitespace-nowrap px-5 py-2.5 text-base font-medium text-[var(--color-primary-text)] hover:bg-[var(--color-soft-cream)] hover:text-[var(--color-temple-maroon)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-warm-saffron)] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--color-temple-maroon)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
