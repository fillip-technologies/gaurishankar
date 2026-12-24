"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HeartHandshake, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { themeCssVariables } from "@/src/constants/theme";

import { CopyButton } from "./CopyButton";
import { donateUpiDetails } from "./donate.data";

/** How long a visitor browses before the popup appears. */
const POPUP_DELAY_MS = 3_000;
/** Pages where the popup would be redundant. */
const HIDDEN_ON_PATHS = ["/donate"];

/** The popup is always in Hindi, whichever language the site is set to. */
export function DonatePopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  // Shown once per page load: a refresh shows it again, moving between pages does not.
  const hasShownRef = useRef(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isHiddenPath = HIDDEN_ON_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  useEffect(() => {
    if (isHiddenPath || hasShownRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      hasShownRef.current = true;
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isHiddenPath]);

  const closePopup = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closePopup, isOpen]);

  const popup = (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[11000] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--color-primary-text)_78%,transparent)] p-4 backdrop-blur-sm"
          style={themeCssVariables}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          lang="hi"
          data-no-translate
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-popup-title"
          onClick={closePopup}
        >
          <motion.div
            className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--color-accent-gold)_45%,var(--color-border))] bg-[var(--color-warm-ivory)] text-center shadow-[0_28px_90px_color-mix(in_srgb,var(--color-primary-text)_30%,transparent)]"
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: 8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative bg-[var(--color-temple-maroon)] px-6 pt-7 pb-6 text-[var(--color-white)]">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_center,var(--color-accent-gold)_1px,transparent_1.4px)] [background-size:22px_22px]"
                aria-hidden="true"
              />
              <button
                ref={closeButtonRef}
                type="button"
                className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-white)_14%,transparent)] text-[var(--color-white)] transition hover:bg-[color-mix(in_srgb,var(--color-white)_26%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
                aria-label="दान की सूचना बंद करें"
                onClick={closePopup}
              >
                <X aria-hidden="true" size={18} />
              </button>

              <p className="relative text-sm font-bold text-[var(--color-accent-gold)]">
                मंदिर सेवा में सहयोग
              </p>
              <h2
                id="donate-popup-title"
                className="relative mt-2 font-[var(--font-noto-devanagari),serif] text-2xl font-semibold leading-snug sm:text-[28px]"
              >
                <span className="text-[var(--color-accent-gold)]">महादेव और माँ गौरी</span> के चरणों में अपनी श्रद्धा अर्पित करें
              </h2>
              <p className="relative mx-auto mt-2 max-w-xs text-sm leading-6 text-[color-mix(in_srgb,var(--color-white)_80%,transparent)]">
                किसी भी UPI ऐप से स्कैन करके सीधे मंदिर न्यास को दान करें।
              </p>
            </div>

            <div className="px-6 pt-6 pb-7">
              <div className="mx-auto w-full max-w-[200px] rounded-xl border-2 border-[color-mix(in_srgb,var(--color-accent-gold)_60%,var(--color-border))] bg-[var(--color-white)] p-3">
                <Image
                  src={donateUpiDetails.qrCodeImage}
                  alt="श्री गौरीशंकर मंदिर न्यास समिति का UPI QR कोड"
                  width={440}
                  height={440}
                  unoptimized
                  className="aspect-square w-full [image-rendering:pixelated]"
                />
              </div>

              <p
                className="mt-4 text-sm font-bold leading-5 text-[var(--color-temple-name)]"
                data-no-translate
              >
                {donateUpiDetails.payeeName}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2">
                <span
                  className="break-all font-mono text-sm font-bold text-[var(--color-temple-maroon)]"
                  data-no-translate
                >
                  {donateUpiDetails.upiId}
                </span>
                <CopyButton value={donateUpiDetails.upiId} label="UPI ID" hindi />
              </div>

              <a
                href={donateUpiDetails.payLink}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-warm-saffron)] px-5 py-3 text-sm font-bold text-[var(--color-white)] transition hover:bg-[var(--color-donate-hover)] md:hidden"
              >
                <HeartHandshake aria-hidden="true" size={18} />
                UPI ऐप से भुगतान करें
              </a>

              <div className="mt-5 flex items-center justify-center gap-5 text-sm font-bold">
                <Link
                  href="/donate"
                  onClick={closePopup}
                  className="text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)]"
                >
                  दान के अन्य तरीके
                </Link>
                <span className="h-4 w-px bg-[var(--color-border)]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={closePopup}
                  className="text-[var(--color-secondary-text)] transition hover:text-[var(--color-primary-text)]"
                >
                  बाद में
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return typeof document === "undefined" ? popup : createPortal(popup, document.body);
}
