"use client";
import { createElement, forwardRef, useCallback, useContext, type HTMLAttributes, type ElementType } from "react";
import { TranslationContext, useI18n } from "../locale/runtime";
import type { Message } from "../locale/types";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { localeProviderProps } from "./props";
import { LocaleDirectionContext } from "./direction";

export { useI18n };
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
    const value = local && Object.hasOwn(local, key) ? local[key] : undefined;
    return value != null ? value : parent?.(key);
  }, [messages, locale, parent]);
  return <LocaleDirectionContext.Provider value={dir ?? inheritedDir}><TranslationContext.Provider value={translate}>{createElement(tag, {
    ...attrs, ref, dir, className: ["mp-locale-provider", className].filter(Boolean).join(" "),
  }, children)}</TranslationContext.Provider></LocaleDirectionContext.Provider>;
});
export const LocaleProvider = withPropsDefaults<LocaleProviderProps, LocaleProviderInstance>(LocaleRoot, localeProviderProps);
