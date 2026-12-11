"use client";
import { createContext, createElement, forwardRef, useCallback, useContext, type HTMLAttributes, type ElementType } from "react";
import { useCurrentMessage, type Message } from "../locale";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { localeProviderProps } from "./props";
import { LocaleDirectionContext } from "./direction";

type Translate = (key: string) => unknown;
const TranslationContext = createContext<Translate | undefined>(undefined);
export interface LocaleProviderProps extends HTMLAttributes<HTMLElement> {
  locale?: string;
  messages?: Record<string, Partial<Message>>;
  tag?: ElementType;
  dir?: "ltr" | "rtl";
}
export type LocaleProviderInstance = HTMLElement;
const LocaleRoot = forwardRef<LocaleProviderInstance, LocaleProviderProps>(function LocaleProvider({locale = "zh-CN", messages, tag = "div", children, className, dir, ...attrs}, ref) {
  const inheritedDir = useContext(LocaleDirectionContext);
  const parent = useContext(TranslationContext);
  const translate = useCallback((key: string) => {
    const local = messages && Object.hasOwn(messages, locale) ? messages[locale] : undefined;
    if (local && key === "lang") return locale;
    return (local && Object.hasOwn(local, key) ? local[key] : undefined) ?? parent?.(key);
  }, [messages, locale, parent]);
  return <LocaleDirectionContext.Provider value={dir ?? inheritedDir}><TranslationContext.Provider value={translate}>{createElement(tag, {
    ...attrs, ref, dir, className: ["mp-locale-provider", className].filter(Boolean).join(" "),
  }, children)}</TranslationContext.Provider></LocaleDirectionContext.Provider>;
});
export const LocaleProvider = withPropsDefaults<LocaleProviderProps, LocaleProviderInstance>(LocaleRoot, localeProviderProps);
export function useI18n() {
  const scoped = useContext(TranslationContext);
  const global = useCurrentMessage();
  const scopedLanguage = scoped?.("lang");
  const language = typeof scopedLanguage === "string" ? scopedLanguage : global.lang ?? "zh-CN";
  function message<K extends keyof Message & string>(key: K): Message[K] | undefined {
    return (scoped?.(key) ?? global[key]) as Message[K] | undefined;
  }
  return {language, message, t(key: string, fallback = key) {
    const value = scoped?.(key) ?? (Object.hasOwn(global, key) ? global[key] : undefined);
    return typeof value === "string" ? value : fallback;
  }};
}
