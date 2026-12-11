export const localeProviderProps = {
  dir: { type: String },
  tag: { type: String, default: "div" },
  locale: { type: String, default: "zh-CN" },
  messages: { type: Object },
} as const;
