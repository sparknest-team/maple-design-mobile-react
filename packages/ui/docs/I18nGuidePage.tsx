import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { docsHref, quickstartRoute } from "./doc-routes";
import { ComponentApi } from "./ComponentApi";
import EnglishDemo from "./i18n/LocaleSwitchDemo.en-US";
import ChineseDemo from "./i18n/LocaleSwitchDemo.zh-CN";
import englishSource from "./i18n/LocaleSwitchDemo.en-US.tsx?raw";
import chineseSource from "./i18n/LocaleSwitchDemo.zh-CN.tsx?raw";
import englishGuide from "./i18n/guide.en-US.md?raw";
import chineseGuide from "./i18n/guide.zh-CN.md?raw";

export default function I18nGuidePage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="guide-page ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Internationalization" : "国际化"}</h1>
      <a className="guide-link" data-docs-link href={docsHref(quickstartRoute, locale)}>{english ? "Getting started" : "开始使用"}</a>
      <ComponentApi page="i18n" english={english} reference={english ? englishGuide : chineseGuide} />
      <section className="example-card">
        <h2 className="ds-md-heading ds-md-h2">{english ? "Change language within this example" : "切换示例内的组件语言"}</h2>
        <Demo />
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
    </main>
  );
}
