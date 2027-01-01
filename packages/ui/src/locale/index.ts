"use client";
import zhCN from "./zh-CN";
import enUS from "./en-US";
import zhTW from "./zh-TW";
import zhHK from "./zh-HK";
import jaJP from "./ja-JP";
import faIR from "./fa-IR";
import {
  add,
  currentMessage,
  initDefaultLocale,
  merge,
  messages,
  store,
  t,
  use,
  useCurrentMessage,
  useLocale,
} from "./runtime";
import type { Message } from "./types";

initDefaultLocale("zh-CN", zhCN);

export type { Message };
export {
  zhCN,
  enUS,
  zhTW,
  zhHK,
  jaJP,
  faIR,
  messages,
  currentMessage,
  add,
  use,
  merge,
  t,
  useCurrentMessage,
  useLocale,
};

export const Locale = {
  zhCN,
  enUS,
  zhTW,
  zhHK,
  jaJP,
  faIR,
  add,
  use,
  merge,
  t,
  useLocale,
  get messages() {
    return store.messages;
  },
  get currentMessage() {
    return store.currentMessage;
  },
};
export default Locale;
export { Locale as _LocaleComponent };
