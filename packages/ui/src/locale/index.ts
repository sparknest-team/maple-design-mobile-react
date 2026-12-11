"use client";
import { useState, useSyncExternalStore } from "react";
import zhCN from "./zh-CN";
import enUS from "./en-US";
import zhTW from "./zh-TW";
import zhHK from "./zh-HK";
import jaJP from "./ja-JP";
import faIR from "./fa-IR";
import type { Message } from "./types";
export type { Message } from "./types";
export { zhCN, enUS, zhTW, zhHK, jaJP, faIR };

function createLocale<T extends object>() {
  let messages: Record<string, Partial<T>> = Object.create(null);
  let currentMessage: Partial<T> = {};
  const listeners = new Set<() => void>();
  const notify = () => { for (const listener of listeners) listener(); };
  return {
    get messages() { return messages; }, get currentMessage() { return currentMessage; },
    subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
    add(lang: string, message: Partial<T>) {
      messages = { ...messages, [lang]: { ...message, lang } };
      notify();
    },
    use(lang: string) {
      if (!Object.hasOwn(messages, lang)) { console.warn(`Unknown locale: ${lang}`); return {}; }
      currentMessage = messages[lang];
      notify();
    },
    merge(lang: string, message: Partial<T>) {
      if (!Object.hasOwn(messages, lang)) { console.warn(`Unknown locale: ${lang}`); return; }
      currentMessage = { ...messages[lang], ...message };
      messages = { ...messages, [lang]: currentMessage };
      notify();
    },
    t(id: string) { return Object.hasOwn(currentMessage, id) ? currentMessage[id as keyof T] : undefined; },
  };
}
const store = createLocale<Message>();
store.add("zh-CN", zhCN);
store.use("zh-CN");
export let messages = store.messages;
export let currentMessage = store.currentMessage;
store.subscribe(() => { messages = store.messages; currentMessage = store.currentMessage; });
export const { add, use, merge, t } = store;
export function useCurrentMessage() {
  return useSyncExternalStore(store.subscribe, () => store.currentMessage, () => store.currentMessage);
}
export function useLocale<T extends object = Message>() {
  const [local] = useState(() => createLocale<T>());
  useSyncExternalStore(local.subscribe, () => local.messages, () => local.messages);
  useSyncExternalStore(local.subscribe, () => local.currentMessage, () => local.currentMessage);
  return local;
}
export const Locale = { zhCN, enUS, zhTW, zhHK, jaJP, faIR, add, use, merge, t, useLocale,
  get messages() { return store.messages; }, get currentMessage() { return store.currentMessage; } };
export default Locale;
export { Locale as _LocaleComponent };
