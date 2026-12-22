import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { docsHref } from "./doc-routes";
import EnglishDemo from "./quickstart/QuickstartTagDemo.en-US";
import ChineseDemo from "./quickstart/QuickstartTagDemo.zh-CN";
import englishSource from "./quickstart/QuickstartTagDemo.en-US.tsx?raw";
import chineseSource from "./quickstart/QuickstartTagDemo.zh-CN.tsx?raw";
import englishGuide from "./quickstart/guide.en-US.md?raw";
import chineseGuide from "./quickstart/guide.zh-CN.md?raw";

export function QuickstartOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page="quickstart"
        english={english}
        activeId={activeId}
        reference={english ? englishGuide : chineseGuide}
      />
      <a href="#quickstart-example" className={activeId === "quickstart-example" ? "active" : undefined}>
        {english ? "Example" : "示例"}
      </a>
      <a href="#quickstart-local-docs" className={activeId === "quickstart-local-docs" ? "active" : undefined}>
        {english ? "Run the documentation locally" : "在本地运行文档站"}
      </a>
    </>
  );
}

export default function QuickstartPage({ english, componentHome }: { english: boolean; componentHome: string }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Getting started" : "开始使用"}</h1>
      <ComponentApi page="quickstart" english={english} reference={english ? englishGuide : chineseGuide} />
      <section className="example-card">
        <h2 id="quickstart-example" className="ds-md-heading ds-md-h2">{english ? "Example" : "示例"}</h2>
        <Demo />
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <h2 id="quickstart-local-docs" className="ds-md-heading ds-md-h2">{english ? "Run the documentation locally" : "在本地运行文档站"}</h2>
      <p>{english ? "From the library repository root, run pnpm dev after installing dependencies and building the package." : "在组件库仓库根目录安装依赖并构建组件包后，运行 pnpm dev。"}</p>
      <ul>
        <li><a className="guide-link" data-docs-link href={docsHref(componentHome, locale)}>{english ? "Browse components" : "浏览组件"}</a></li>
      </ul>
    </main>
  );
}
