import { ComponentApi } from "./ComponentApi";
import { ExampleChapters } from "./ComponentExamples";
import { docsHref, styleUtilitiesRoute, type styleGuideSection } from "./doc-routes";
import { StyleTopicLinks, StyleTopicPage } from "./StyleTopicPage";

export default function StyleGuide({ english, section }: { english: boolean; section?: ReturnType<typeof styleGuideSection> }) {
  if (section && section !== "style" && section !== "utilities") {
    return <StyleTopicPage english={english} topic={section} />;
  }
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main className="guide-page ds-md-doc" lang={locale}>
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
