"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

import { englishToHindi, hindiToEnglish, type Language } from "./translations";

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
  translate: (text: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "temple-language";
const SKIP_SELECTOR = "script, style, textarea, input, select, [data-no-translate]";

const languageListeners = new Set<() => void>();

function subscribeToLanguage(listener: () => void) {
  languageListeners.add(listener);
  return () => languageListeners.delete(listener);
}

function readLanguage(): Language {
  return window.localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";
}

function setLanguage(nextLanguage: Language) {
  window.localStorage.setItem(STORAGE_KEY, nextLanguage);
  languageListeners.forEach((listener) => listener());
}

function normalize(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function translateText(text: string, language: Language) {
  const trimmed = normalize(text);

  if (!trimmed) {
    return text;
  }

  const dictionary = language === "hi" ? englishToHindi : hindiToEnglish;
  const translated = dictionary[trimmed];

  if (translated) {
    return text.replace(trimmed, translated);
  }

  return Object.entries(dictionary)
    .sort(([left], [right]) => right.length - left.length)
    .reduce((currentText, [source, target]) => currentText.replaceAll(source, target), text);
}

function translateNode(node: Node, language: Language) {
  if (node.parentElement?.closest("[data-no-translate]")) {
    return;
  }

  if (node.nodeType === Node.TEXT_NODE) {
    node.textContent = translateText(node.textContent ?? "", language);
    return;
  }

  if (!(node instanceof HTMLElement) || node.matches(SKIP_SELECTOR)) {
    return;
  }

  ["aria-label", "title", "placeholder"].forEach((attribute) => {
    const value = node.getAttribute(attribute);

    if (value) {
      node.setAttribute(attribute, translateText(value, language));
    }
  });

  node.childNodes.forEach((childNode) => translateNode(childNode, language));
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The server always renders English, so the first browser render must match it before switching.
  const language = useSyncExternalStore<Language>(subscribeToLanguage, readLanguage, () => "en");

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === "en" ? "hi" : "en"),
      translate: (text: string) => (language === "hi" ? englishToHindi[text] ?? text : text),
    }),
    [language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    translateNode(document.body, language);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => translateNode(node, language));
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
