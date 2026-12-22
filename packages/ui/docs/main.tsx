import "@maple-design/touch-emulator-react";
import { DemoWorkspace } from "@sparknest/ui-doc-preview-react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import { StrictMode, version as reactVersion, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import uiPackage from "../package.json";
import { useDocsLocale } from "./i18n/use-docs-locale";
import App from "./App";
import "../src/style";
import "./site.css";

const files = import.meta.glob<string>(["/src/**/*.{en-US,zh-CN}.tsx", "/docs/**/*.{en-US,zh-CN}.tsx"], { query: "?raw", import: "default" });
const copyFiles = import.meta.glob<string>(["/src/**/*.{en-US,zh-CN}.tsx", "/docs/**/*.{en-US,zh-CN}.tsx"], { query: "?standalone", import: "default" });
const loadModules = async () => (await import("virtual:demo-source-modules")).default;
const playground = {
  name: uiPackage.name,
  version: uiPackage.version,
  iconsName: "@maple-design/icons-react",
  iconsVersion: uiPackage.version,
  reactVersion,
};

function PreviewLocale({ locale, children }: { locale: "en-US" | "zh-CN"; children: ReactNode }) {
  useDocsLocale(locale);
  return <LocaleProvider locale={locale} messages={{ "en-US": enUS, "zh-CN": zhCN }}>{children}</LocaleProvider>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemoWorkspace files={files} copyFiles={copyFiles} loadModules={loadModules} devMode={import.meta.env.DEV}
      playground={playground}
      wrapDemo={(demo, locale) => <PreviewLocale locale={locale}>{demo}</PreviewLocale>}>
      <App />
    </DemoWorkspace>
  </StrictMode>,
);
