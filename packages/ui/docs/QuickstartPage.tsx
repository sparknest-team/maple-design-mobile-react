import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi } from "./ComponentApi";
import { docsHref, i18nGuideRoute, practicesRoute, styleGuideRoute } from "./doc-routes";
import EnglishDemo from "./quickstart/QuickstartTagDemo.en-US";
import ChineseDemo from "./quickstart/QuickstartTagDemo.zh-CN";
import englishSource from "./quickstart/QuickstartTagDemo.en-US.tsx?raw";
import chineseSource from "./quickstart/QuickstartTagDemo.zh-CN.tsx?raw";
import englishGuide from "./quickstart/guide.en-US.md?raw";
import chineseGuide from "./quickstart/guide.zh-CN.md?raw";

export default function QuickstartPage({ english, componentHome }: { english: boolean; componentHome: string }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="guide-page ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Getting started" : "开始使用"}</h1>
      <ComponentApi page="quickstart" english={english} reference={english ? englishGuide : chineseGuide} />
      <section className="example-card">
        <h2 className="ds-md-heading ds-md-h2">{english ? "Example" : "示例"}</h2>
        <Demo />
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <h2 className="ds-md-heading ds-md-h2">{english ? "Run the documentation locally" : "在本地运行文档站"}</h2>
      <p>{english ? "From the library repository root, run pnpm dev after installing dependencies and building the package." : "在组件库仓库根目录安装依赖并构建组件包后，运行 pnpm dev。"}</p>
      <ul>
        <li><a className="guide-link" data-docs-link href={docsHref(componentHome, locale)}>{english ? "Browse components" : "浏览组件"}</a></li>
        <li><a className="guide-link" data-docs-link href={docsHref(practicesRoute, locale)}>{english ? "Business scenarios" : "业务场景"}</a></li>
        <li><a className="guide-link" data-docs-link href={docsHref(i18nGuideRoute, locale)}>{english ? "Internationalization" : "国际化"}</a></li>
        <li><a className="guide-link" data-docs-link href={docsHref(styleGuideRoute, locale)}>{english ? "Styles and themes" : "样式与主题"}</a></li>
      </ul>
    </main>
  );
}
