"use client";
import { createContext, useContext, useState, useSyncExternalStore } from "react";
import type { Message } from "./types";

export type Translate = (key: string) => unknown;
export const TranslationContext = createContext<Translate | undefined>(undefined);

interface CreateLocaleOptions {
  onActivate?: () => void;
  onResetDefault?: () => void;
}

export function createLocale<T extends object>(options?: CreateLocaleOptions) {
  let messages: Record<string, Partial<T>> = Object.create(null);
  let currentMessage: Partial<T> = {};
  const listeners = new Set<() => void>();
  const notify = () => {
    for (const listener of listeners) listener();
  };
  return {
    get messages() {
      return messages;
    },
    get currentMessage() {
      return currentMessage;
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    add(lang: string, message: Partial<T>) {
      messages = { ...messages, [lang]: { ...message, lang } };
      notify();
    },
    use(lang: string) {
      if (!Object.hasOwn(messages, lang)) {
        if (lang === "zh-CN" && options?.onResetDefault) {
          currentMessage = {};
          options.onResetDefault();
          notify();
          return {};
        }
        console.warn(`Unknown locale: ${lang}`);
        return {};
      }
      currentMessage = messages[lang];
      options?.onActivate?.();
      notify();
    },
    merge(lang: string, message: Partial<T>) {
      if (!Object.hasOwn(messages, lang)) {
        console.warn(`Unknown locale: ${lang}`);
        return;
      }
      currentMessage = { ...messages[lang], ...message };
      messages = { ...messages, [lang]: currentMessage };
      options?.onActivate?.();
      notify();
    },
    t(id: string) {
      return Object.hasOwn(currentMessage, id) ? currentMessage[id as keyof T] : undefined;
    },
  };
}

let defaultLocaleReady = false;

export const store = createLocale<Message>({
  onActivate() {
    defaultLocaleReady = true;
  },
  onResetDefault() {
    defaultLocaleReady = false;
  },
});

export function isDefaultLocaleReady() {
  return defaultLocaleReady;
}

export function initDefaultLocale(lang: string, message: Partial<Message>) {
  store.add(lang, message);
  store.use(lang);
  defaultLocaleReady = true;
}

export let messages = store.messages;
export let currentMessage = store.currentMessage;
store.subscribe(() => {
  messages = store.messages;
  currentMessage = store.currentMessage;
});

export const { add, use, merge, t } = store;

export function useCurrentMessage() {
  return useSyncExternalStore(store.subscribe, () => store.currentMessage, () => store.currentMessage);
}

export function useDefaultLocaleReady() {
  return useSyncExternalStore(store.subscribe, isDefaultLocaleReady, isDefaultLocaleReady);
}

export function useLocale<T extends object = Message>() {
  const [local] = useState(() => createLocale<T>());
  useSyncExternalStore(local.subscribe, () => local.messages, () => local.messages);
  useSyncExternalStore(local.subscribe, () => local.currentMessage, () => local.currentMessage);
  return local;
}

export function useI18n(defaults?: Partial<Message>) {
  const scoped = useContext(TranslationContext);
  const global = useCurrentMessage();
  const ready = useDefaultLocaleReady();
  const scopedLanguage = scoped?.("lang");
  const language = typeof scopedLanguage === "string" ? scopedLanguage : global.lang ?? "zh-CN";
  function message<K extends keyof Message & string>(key: K): Message[K] | undefined {
    const localVal = scoped?.(key);
    if (localVal !== undefined) return localVal as Message[K];
    if (Object.hasOwn(global, key)) return global[key] as Message[K];
    if (!ready && defaults && Object.hasOwn(defaults, key)) return defaults[key] as Message[K];
    if (!ready && key === "lang") return "zh-CN" as Message[K];
    return undefined;
  }
  return {
    language,
    message,
    t(key: string, fallback = key) {
      const value = message(key as keyof Message & string);
      return typeof value === "string" ? value : fallback;
    },
  };
}
