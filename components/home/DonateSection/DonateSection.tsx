import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Landmark, Flame, HandHeart } from "lucide-react";

import { CopyButton } from "@/components/donate/CopyButton";
import { donateUpiDetails } from "@/components/donate/donate.data";
import { themeCssVariables } from "@/src/constants/theme";

const supportAreas = [
  { icon: Flame, label: "Daily puja and aarti" },
  { icon: Landmark, label: "Temple upkeep and renovation" },
  { icon: HandHeart, label: "Prasad and community seva" },
];

export function DonateSection() {
  return (
    <section
      className="relative overflow-hidden bg-[var(--color-temple-maroon)] py-16 text-[var(--color-white)] sm:py-20 lg:py-24"
      style={themeCssVariables}
      aria-labelledby="home-donate-title"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_center,var(--color-accent-gold)_1px,transparent_1.4px)] [background-size:28px_28px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[color-mix(in_srgb,var(--color-warm-saffron)_35%,transparent)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-[color-mix(in_srgb,var(--color-accent-gold)_22%,transparent)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="flex items-center gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-gold)]">
              Support Temple Seva
            </p>
            <span className="h-px w-16 bg-[var(--color-accent-gold)]" aria-hidden="true" />
          </div>

          <h2
            id="home-donate-title"
            className="mt-6 font-[var(--font-cormorant),serif] text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
          >
            <span className="block">Offer Your Seva to</span>
            <span className="text-[var(--color-accent-gold)]">Mahadev &amp; Maa Gauri</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[color-mix(in_srgb,var(--color-white)_82%,transparent)] sm:text-lg">
            Every offering, big or small, keeps the temple lamps burning. Scan
            the QR code with any UPI app to donate directly to the temple trust.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {supportAreas.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-[color-mix(in_srgb,var(--color-accent-gold)_35%,transparent)] bg-[color-mix(in_srgb,var(--color-white)_7%,transparent)] px-4 py-3 text-sm font-semibold"
              >
                <Icon aria-hidden="true" size={18} className="shrink-0 text-[var(--color-accent-gold)]" />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-warm-saffron)] px-6 py-3 text-sm font-bold text-[var(--color-white)] shadow-[0_12px_28px_color-mix(in_srgb,var(--color-warm-saffron)_35%,transparent)] transition hover:bg-[var(--color-donate-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
            >
              <HeartHandshake aria-hidden="true" size={18} />
              Donate Now
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-accent-gold)] transition hover:text-[var(--color-white)]"
            >
              Bank transfer details
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[380px]">
          <div className="rounded-3xl border border-[color-mix(in_srgb,var(--color-accent-gold)_55%,transparent)] bg-[var(--color-warm-ivory)] p-6 text-center text-[var(--color-primary-text)] shadow-[0_30px_70px_color-mix(in_srgb,black_35%,transparent)]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-warm-saffron)]">
              Scan to Pay
            </p>
            <p className="mt-1 text-sm text-[var(--color-secondary-text)]">
              With any BHIM UPI app
            </p>

            <div className="mx-auto mt-5 w-full max-w-[230px] rounded-2xl border-2 border-[color-mix(in_srgb,var(--color-accent-gold)_60%,var(--color-border))] bg-[var(--color-white)] p-3">
              <Image
                src={donateUpiDetails.qrCodeImage}
                alt="UPI QR code for Sri Gourishankar Mandir Nyas Samiti"
                width={440}
                height={440}
                unoptimized
                className="aspect-square w-full [image-rendering:pixelated]"
              />
            </div>

            <p
              className="mt-5 text-sm font-bold leading-5 text-[var(--color-temple-name)]"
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
              <CopyButton value={donateUpiDetails.upiId} label="UPI ID" />
            </div>

            <a
              href={donateUpiDetails.payLink}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-temple-maroon)] px-5 py-3 text-sm font-bold text-[var(--color-white)] transition hover:bg-[var(--color-warm-saffron)] md:hidden"
            >
              <HeartHandshake aria-hidden="true" size={18} />
              Pay with UPI App
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
