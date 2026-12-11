import { useLayoutEffect } from "react";
import { Locale, enUS, zhCN } from "@maple-design/ui-react/locale";

export function useDocsLocale(language: "en-US" | "zh-CN") {
  useLayoutEffect(() => {
    if (!Locale.messages[language]) Locale.add(language, language === "en-US" ? enUS : zhCN);
    Locale.use(language);
  }, [language]);
}
