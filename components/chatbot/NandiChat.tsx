"use client";

import { SendHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { themeCssVariables } from "@/src/constants/theme";
import { useLanguage } from "@/src/i18n/LanguageProvider";
import type { Language } from "@/src/i18n/translations";

import { askNandi, type NandiLink, nandiSuggestions, nandiWelcome } from "./nandi.answers";

type Message = { id: number; from: "visitor" | "nandi"; text: string; language: Language; links: NandiLink[] };

const labels = {
  en: { title: "Ask Nandi", subtitle: "Temple help", close: "Close chat", placeholder: "Type your question", send: "Send question", topics: "Common questions" },
  hi: { title: "नंदी से पूछें", subtitle: "मंदिर सहायता", close: "चैट बंद करें", placeholder: "अपना प्रश्न लिखें", send: "प्रश्न भेजें", topics: "सामान्य प्रश्न" },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]";
const linkClass = `inline-flex min-h-9 items-center rounded-full border border-[var(--color-temple-maroon)] px-3.5 py-1.5 text-sm font-semibold text-[var(--color-temple-maroon)] transition hover:bg-[var(--color-temple-maroon)] hover:text-white ${focusRing}`;

export function NandiChat({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastQuestionRef = useRef<HTMLLIElement>(null);
  const text = labels[language];

  useEffect(() => {
    if (!isOpen) return;

    // On phones, focusing the input would open the keyboard over the suggestions.
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
    else panelRef.current?.focus();
  }, [isOpen]);

  // Keep the newest question at the top so a long answer is read from its beginning.
  useEffect(() => {
    if (isOpen) lastQuestionRef.current?.scrollIntoView({ block: "start" });
  }, [isOpen, messages]);

  if (!isOpen) return null;

  const ask = (value: string) => {
    const asked = value.trim();
    if (!asked) return;

    const reply = askNandi(asked, language);
    setMessages((prev) => [
      ...prev,
      { id: prev.length, from: "visitor", text: asked, language: reply.language, links: [] },
      { id: prev.length + 1, from: "nandi", ...reply },
    ]);
    setQuestion("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(question);
  };

  const closeOnPhone = () => {
    if (window.matchMedia("(max-width: 639px)").matches) onClose();
  };

  const lastQuestionId = messages.length - 2;

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-label={text.title}
      lang={language}
      tabIndex={-1}
      data-no-translate
      style={themeCssVariables}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="fixed inset-x-3 bottom-3 z-[1100] flex h-[min(620px,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-[var(--color-accent-gold)] bg-[var(--color-warm-ivory)] text-[var(--color-primary-text)] shadow-[0_24px_60px_rgba(44,36,27,0.35)] outline-none sm:left-auto sm:right-4 sm:w-[390px]"
    >
      <div className="flex items-center gap-3 bg-[var(--color-temple-maroon)] px-4 py-3 text-white">
        <Image src="/images/AskNandi.png" alt="" width={48} height={48} className="size-12 object-contain" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold leading-6">{text.title}</h2>
          <p className="text-sm text-white/85">{text.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={text.close}
          className={`grid size-11 cursor-pointer place-items-center rounded-full transition hover:bg-white/15 ${focusRing}`}
        >
          <X aria-hidden="true" size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
        <p className="text-[15px] leading-6">{nandiWelcome(language)}</p>
        <ol role="log" aria-live="polite" className="mt-4 space-y-4">
          {messages.map((message) => (
            <li
              key={message.id}
              ref={message.id === lastQuestionId ? lastQuestionRef : undefined}
              lang={message.language}
              className={message.from === "visitor" ? "flex scroll-mt-2 justify-end" : ""}
            >
              {message.from === "visitor" ? (
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-[var(--color-temple-maroon)] px-4 py-2.5 text-[15px] leading-6 text-white [overflow-wrap:anywhere]">
                  {message.text}
                </p>
              ) : (
                <div className="rounded-2xl rounded-tl-sm border border-[var(--color-border)] bg-white px-4 py-3">
                  <p className="whitespace-pre-line text-[15px] leading-6 [overflow-wrap:anywhere]">{message.text}</p>
                  {message.links.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.links.map((link) =>
                        link.href.startsWith("/") ? (
                          <Link key={link.href} href={link.href} onClick={closeOnPhone} className={linkClass}>
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            key={link.href}
                            href={link.href}
                            {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                            className={linkClass}
                          >
                            {link.label}
                          </a>
                        ),
                      )}
                    </div>
                  ) : null}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-[var(--color-border)] bg-[var(--color-soft-cream)] p-3">
        <div
          role="group"
          aria-label={text.topics}
          className={`mb-3 flex gap-2 ${messages.length === 0 ? "flex-wrap" : "overflow-x-auto pb-1"}`}
        >
          {nandiSuggestions[language].map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => ask(suggestion)}
              className={`min-h-9 shrink-0 cursor-pointer rounded-full border border-[var(--color-mantra-border)] bg-white px-3.5 py-1.5 text-sm font-medium transition hover:border-[var(--color-temple-maroon)] ${focusRing}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={inputRef}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={200}
            autoComplete="off"
            aria-label={text.placeholder}
            placeholder={text.placeholder}
            className={`h-11 min-w-0 flex-1 rounded-full border border-[var(--color-mantra-border)] bg-white px-4 text-base ${focusRing}`}
          />
          <button
            type="submit"
            disabled={!question.trim()}
            aria-label={text.send}
            className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--color-temple-maroon)] text-white transition hover:bg-[var(--color-donate-hover)] disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
          >
            <SendHorizontal aria-hidden="true" size={20} />
          </button>
        </form>
      </div>
    </div>,
    document.body,
  );
}
