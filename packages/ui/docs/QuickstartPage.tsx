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
        {english ? "Interactive example" : "交互示例"}
      </a>
    </>
  );
}

export default function QuickstartPage({ english, componentHome }: { english: boolean; componentHome: string }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Quick start" : "快速开始"}</h1>
      <ComponentApi page="quickstart" english={english} reference={english ? englishGuide : chineseGuide} />
      <h2 id="quickstart-example" className="ds-md-heading ds-md-h2">
        {english ? "Interactive example" : "交互示例"}
      </h2>
      <section className="example-card">
        <div className="docs-demo-content">
          <Demo />
        </div>
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <p>
        <a className="guide-link" data-docs-link href={docsHref(componentHome, locale)}>
          {english ? "Browse all components →" : "浏览全部组件 →"}
        </a>
      </p>
    </main>
  );
}
