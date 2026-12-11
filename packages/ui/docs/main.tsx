import { DemoWorkspace } from "@sparknest/ui-doc-preview-react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { useDocsLocale } from "./i18n/use-docs-locale";
import App from "./App";
import "../src/style";
import "./site.css";

const files = import.meta.glob<string>(["/src/**/*.{en-US,zh-CN}.tsx", "/docs/**/*.{en-US,zh-CN}.tsx"], { eager: true, query: "?raw", import: "default" });
const copyFiles = import.meta.glob<string>(["/src/**/*.{en-US,zh-CN}.tsx", "/docs/**/*.{en-US,zh-CN}.tsx"], { eager: true, query: "?standalone", import: "default" });
const loadModules = async () => (await import("virtual:demo-source-modules")).default;

function PreviewLocale({ locale, children }: { locale: "en-US" | "zh-CN"; children: ReactNode }) {
  useDocsLocale(locale);
  return <LocaleProvider locale={locale} messages={{ "en-US": enUS, "zh-CN": zhCN }}>{children}</LocaleProvider>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemoWorkspace files={files} copyFiles={copyFiles} loadModules={loadModules} devMode={import.meta.env.DEV}
      wrapDemo={(demo, locale) => <PreviewLocale locale={locale}>{demo}</PreviewLocale>}>
      <App />
    </DemoWorkspace>
  </StrictMode>,
);
