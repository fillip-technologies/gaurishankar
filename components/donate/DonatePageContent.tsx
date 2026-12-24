import Image from "next/image";
import {
  Building2,
  Download,
  HeartHandshake,
  Phone,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { themeCssVariables } from "@/src/constants/theme";

import { CopyButton } from "./CopyButton";
import {
  donateBankDetails,
  donateContact,
  donateSteps,
  donateUpiDetails,
} from "./donate.data";

const cardClass =
  "border border-[color-mix(in_srgb,var(--color-accent-gold)_42%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-soft-cream)_76%,var(--color-warm-ivory))] shadow-[0_18px_55px_color-mix(in_srgb,var(--color-temple-maroon)_10%,transparent)]";

const headingClass =
  "font-[var(--font-noto-devanagari),var(--font-cormorant),serif] font-semibold text-[var(--color-temple-name)]";

const labelClass =
  "text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-warm-saffron)]";

const bankRows = [
  { label: "Bank", value: donateBankDetails.bankName, copy: false },
  { label: "Account Number", value: donateBankDetails.accountNumber, copy: true },
  { label: "IFSC Code", value: donateBankDetails.ifscCode, copy: true },
];

export function DonatePageContent() {
  return (
    <main
      className="relative overflow-hidden bg-[var(--color-warm-ivory)] pt-48 pb-16 text-[var(--color-primary-text)] sm:pt-52 sm:pb-20 lg:pt-60 lg:pb-24"
      style={themeCssVariables}
    >
      <div
        className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_center,var(--color-accent-gold)_1px,transparent_1.4px)] [background-size:30px_30px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1080px] px-6 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-warm-saffron)]">
            Support Temple Seva
          </p>
          <h1 className={`${headingClass} mt-3 text-4xl leading-tight sm:text-5xl`}>
            Donate to Shri GauriShankar Temple
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--color-secondary-text)]">
            Your offering supports daily puja, aarti, mandir construction,
            temple upkeep, and community seva. Donate instantly with any UPI app, or transfer directly to the
            temple trust&apos;s bank account.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* UPI / QR */}
          <section
            className={`${cardClass} relative overflow-hidden p-6 sm:p-8`}
            aria-labelledby="donate-upi-heading"
          >
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-warm-saffron),var(--color-accent-gold),var(--color-temple-maroon))]"
              aria-hidden="true"
            />

            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-warm-saffron)_16%,transparent)] text-[var(--color-warm-saffron)]">
                <Smartphone aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 id="donate-upi-heading" className={`${headingClass} text-2xl sm:text-3xl`}>
                  Scan to Pay
                </h2>
                <p className="text-sm text-[var(--color-secondary-text)]">
                  With any BHIM UPI app
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center gap-7 sm:flex-row sm:items-start">
              <div className="w-full max-w-[250px] shrink-0">
                <div className="rounded-2xl border-2 border-[color-mix(in_srgb,var(--color-accent-gold)_60%,var(--color-border))] bg-[var(--color-white)] p-4 shadow-[0_10px_30px_color-mix(in_srgb,var(--color-warm-saffron)_18%,transparent)]">
                  <Image
                    src={donateUpiDetails.qrCodeImage}
                    alt="UPI QR code for Sri Gourishankar Mandir Nyas Samiti"
                    width={440}
                    height={440}
                    unoptimized
                    preload
                    className="aspect-square w-full [image-rendering:pixelated]"
                  />
                </div>
                <a
                  href={donateUpiDetails.qrCodeImage}
                  download="gaurishankar-temple-upi-qr.png"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 text-sm font-bold text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)]"
                >
                  <Download aria-hidden="true" size={16} />
                  Download QR Code
                </a>
              </div>

              <div className="w-full min-w-0 space-y-4">
                <div className="border border-[var(--color-border)] bg-[var(--color-warm-ivory)] p-4">
                  <p className={labelClass}>Payee Name</p>
                  <p
                    className="mt-1 text-base font-bold leading-6 text-[var(--color-primary-text)]"
                    data-no-translate
                  >
                    {donateUpiDetails.payeeName}
                  </p>
                </div>

                <div className="border border-[var(--color-border)] bg-[var(--color-warm-ivory)] p-4">
                  <p className={labelClass}>UPI ID</p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                    <p
                      className="break-all font-mono text-lg font-bold text-[var(--color-temple-maroon)]"
                      data-no-translate
                    >
                      {donateUpiDetails.upiId}
                    </p>
                    <CopyButton value={donateUpiDetails.upiId} label="UPI ID" />
                  </div>
                </div>

                <a
                  href={donateUpiDetails.payLink}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-warm-saffron)] px-5 py-3 text-sm font-bold text-[var(--color-white)] shadow-[0_12px_28px_color-mix(in_srgb,var(--color-warm-saffron)_30%,transparent)] transition hover:bg-[var(--color-donate-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-alert-icon)] md:hidden"
                >
                  <HeartHandshake aria-hidden="true" size={18} />
                  Pay with UPI App
                </a>

                <div>
                  <p className={labelClass}>Accepted on</p>
                  <ul className="mt-2 flex flex-wrap gap-2" data-no-translate>
                    {donateUpiDetails.apps.map((app) => (
                      <li
                        key={app}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-1 text-xs font-semibold text-[var(--color-secondary-text)]"
                      >
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Bank transfer */}
          <section
            className={`${cardClass} p-6 sm:p-8`}
            aria-labelledby="donate-bank-heading"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-accent-gold)_16%,transparent)] text-[var(--color-temple-maroon)]">
                <Building2 aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 id="donate-bank-heading" className={`${headingClass} text-2xl sm:text-3xl`}>
                  Bank Transfer
                </h2>
                <p className="text-sm text-[var(--color-secondary-text)]">
                  NEFT / IMPS / RTGS
                </p>
              </div>
            </div>

            <dl className="mt-7 space-y-4">
              {bankRows.map((row) => (
                <div
                  key={row.label}
                  className="border border-[var(--color-border)] bg-[var(--color-warm-ivory)] p-4"
                >
                  <dt className={labelClass}>{row.label}</dt>
                  <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={
                        row.copy
                          ? "font-mono text-xl font-bold tracking-wide text-[var(--color-temple-maroon)]"
                          : "text-lg font-bold text-[var(--color-primary-text)]"
                      }
                      data-no-translate={row.copy ? true : undefined}
                    >
                      {row.value}
                    </span>
                    {row.copy ? <CopyButton value={row.value} label={row.label} /> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* How to donate */}
        <section className="mt-12" aria-labelledby="donate-steps-heading">
          <h2
            id="donate-steps-heading"
            className={`${headingClass} text-center text-2xl sm:text-3xl`}
          >
            How to Donate
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {donateSteps.map((step, index) => (
              <li key={step.title} className={`${cardClass} flex gap-4 p-5`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--color-temple-maroon)] text-sm font-bold text-[var(--color-white)]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold text-[var(--color-primary-text)]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--color-secondary-text)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Trust note */}
        <div className="mt-8 flex flex-col gap-4 border border-[color-mix(in_srgb,var(--color-bilva-green)_35%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-bilva-green)_8%,var(--color-warm-ivory))] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <ShieldCheck
              aria-hidden="true"
              size={22}
              className="mt-0.5 shrink-0 text-[var(--color-bilva-green)]"
            />
            <p className="text-sm leading-6 text-[var(--color-secondary-text)]">
              Please donate only to the official UPI ID and bank account shown on
              this page. For a donation receipt or any help, contact the temple
              office.
            </p>
          </div>
          <a
            href={donateContact.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 font-bold text-[var(--color-temple-maroon)] transition hover:text-[var(--color-warm-saffron)]"
          >
            <Phone aria-hidden="true" size={16} />
            {donateContact.phone}
          </a>
        </div>
      </div>
    </main>
  );
}
