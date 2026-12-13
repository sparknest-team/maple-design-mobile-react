import { ComponentApi } from "./ComponentApi";
import { LocalizedExample } from "./ComponentExamples";
import { docsHref, styleGuideRoute, styleTopics, type StyleTopic } from "./doc-routes";

import colorChinese from "./style-topics/color.zh-CN.md?raw";
import colorEnglish from "./style-topics/color.en-US.md?raw";
import typographyChinese from "./style-topics/typography.zh-CN.md?raw";
import typographyEnglish from "./style-topics/typography.en-US.md?raw";
import paletteChinese from "./style-topics/palette.zh-CN.md?raw";
import paletteEnglish from "./style-topics/palette.en-US.md?raw";
import elevationChinese from "./style-topics/elevation.zh-CN.md?raw";
import elevationEnglish from "./style-topics/elevation.en-US.md?raw";
import atomicCssChinese from "./style-topics/atomic-css.zh-CN.md?raw";
import atomicCssEnglish from "./style-topics/atomic-css.en-US.md?raw";
import atomicUsageChinese from "./style-topics/atomic-usage.zh-CN.md?raw";
import atomicUsageEnglish from "./style-topics/atomic-usage.en-US.md?raw";

const topics = {
  color: {
    heading: { "zh-CN": "颜色工具类", "en-US": "Color utilities" },
    reference: { "zh-CN": colorChinese, "en-US": colorEnglish },
    demo: "../src/style/example/StyleColorsDemo",
  },
  palette: {
    heading: { "zh-CN": "色板", "en-US": "Color palette" },
    reference: { "zh-CN": paletteChinese, "en-US": paletteEnglish },
    demo: "../src/palette/example/basic",
  },
  typography: {
    heading: { "zh-CN": "排版样式", "en-US": "Typography styles" },
    reference: { "zh-CN": typographyChinese, "en-US": typographyEnglish },
    demo: "../src/style/example/StyleTypographyDemo",
  },
  elevation: {
    heading: { "zh-CN": "阴影层级", "en-US": "Elevation" },
    reference: { "zh-CN": elevationChinese, "en-US": elevationEnglish },
    demo: "../src/style/example/basic",
  },
  "atomic-css": {
    heading: { "zh-CN": "原子样式", "en-US": "Atomic CSS" },
    reference: { "zh-CN": atomicCssChinese, "en-US": atomicCssEnglish },
    demo: "../src/atomic-css/example/basic",
  },
  "atomic-usage": {
    heading: { "zh-CN": "常用原子样式", "en-US": "Common utility recipes" },
    reference: { "zh-CN": atomicUsageChinese, "en-US": atomicUsageEnglish },
    demo: "../src/atomic-usage/example/basic",
  },
} as const;

export function StyleTopicLinks({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <ul>
      {styleTopics.map(topic => (
        <li key={topic}>
          <a className="guide-link" data-docs-link href={docsHref(styleGuideRoute + "/" + topic, locale)}>{topics[topic].heading[locale]}</a>
        </li>
      ))}
    </ul>
  );
}

export function StyleTopicPage({ english, topic }: { english: boolean; topic: StyleTopic }) {
  const locale = english ? "en-US" : "zh-CN";
  const { heading, reference, demo } = topics[topic];
  const related = topic === "color" ? "palette" : topic === "palette" ? "color" : undefined;
  return (
    <main className="guide-page ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{heading[locale]}</h1>
      <a className="guide-link" data-docs-link href={docsHref(styleGuideRoute, locale)}>{english ? "Styles and themes" : "样式与主题"}</a>
      <ComponentApi page={"style-" + topic} english={english} reference={reference[locale]} />
      {related && (
        <a className="guide-link" data-docs-link href={docsHref(styleGuideRoute + "/" + related, locale)}>{topics[related].heading[locale]}</a>
      )}
      <section className="example-card">
        <h2 className="ds-md-heading ds-md-h2">{english ? "Example" : "示例"}</h2>
        <LocalizedExample path={`${demo}.${locale}.tsx`} locale={locale} />
      </section>
    </main>
  );
}
