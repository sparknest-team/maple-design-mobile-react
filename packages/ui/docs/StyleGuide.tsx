import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { ExampleChapters } from "./ComponentExamples";
import { docsHref, styleUtilitiesRoute, type styleGuideSection } from "./doc-routes";
import { StyleTopicLinks, StyleTopicOutline, StyleTopicPage } from "./StyleTopicPage";

export function StyleGuideOutline({
  english,
  section,
  activeId,
}: {
  english: boolean;
  section?: ReturnType<typeof styleGuideSection>;
  activeId?: string;
}) {
  if (section && section !== "style" && section !== "utilities") {
    return <StyleTopicOutline english={english} topic={section} activeId={activeId} />;
  }
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline page="style" english={english} activeId={activeId} />
      <a href="#utilities" className={activeId === "utilities" ? "active" : undefined}>
        {english ? "Utility classes" : "工具类"}
      </a>
    </>
  );
}

export default function StyleGuide({ english, section }: { english: boolean; section?: ReturnType<typeof styleGuideSection> }) {
  if (section && section !== "style" && section !== "utilities") {
    return <StyleTopicPage english={english} topic={section} />;
  }
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Styles and themes" : "样式与主题"}</h1>
      <StyleTopicLinks english={english} />
      <ul>
        <li><a className="guide-link" data-docs-link href={docsHref(styleUtilitiesRoute, locale)}>{english ? "Utility classes" : "工具类示例"}</a></li>
        <li><a className="guide-link" data-docs-link href={docsHref("components/themes", locale)}>{english ? "Built-in themes" : "内置主题"}</a></li>
        <li><a className="guide-link" data-docs-link href={docsHref("components/theme-provider", locale)}>ThemeProvider</a></li>
      </ul>
      <ComponentApi page="style" english={english} />
      <ExampleChapters id="style" english={english} />
      <section id="utilities" className="example-group">
        <h2 className="ds-md-heading ds-md-h2">{english ? "Utility classes" : "工具类"}</h2>
        <ExampleChapters id="utilities" english={english} />
      </section>
    </main>
  );
}
