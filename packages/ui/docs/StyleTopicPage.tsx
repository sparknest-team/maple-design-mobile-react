import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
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
import alignmentChinese from "./style-topics/alignment.zh-CN.md?raw";
import alignmentEnglish from "./style-topics/alignment.en-US.md?raw";
import { AlignmentVisuals } from "./AlignmentVisuals";

const topics: Record<
  StyleTopic,
  {
    heading: { "zh-CN": string; "en-US": string };
    reference: { "zh-CN": string; "en-US": string };
    demo?: string;
  }
> = {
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
  alignment: {
    heading: { "zh-CN": "容器与表单对齐", "en-US": "Container and form alignment" },
    reference: { "zh-CN": alignmentChinese, "en-US": alignmentEnglish },
  },
};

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

export function StyleTopicOutline({
  english,
  topic,
  activeId,
}: {
  english: boolean;
  topic: StyleTopic;
  activeId?: string;
}) {
  const locale = english ? "en-US" : "zh-CN";
  const { reference, demo } = topics[topic];
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline page={"style-" + topic} english={english} activeId={activeId} reference={reference[locale]} />
      {demo && (
        <a href={`#style-${topic}-example`} className={activeId === `style-${topic}-example` ? "active" : undefined}>
          {english ? "Example" : "示例"}
        </a>
      )}
    </>
  );
}

export function StyleTopicPage({ english, topic }: { english: boolean; topic: StyleTopic }) {
  const locale = english ? "en-US" : "zh-CN";
  const { heading, reference, demo } = topics[topic];
  const related = topic === "color" ? "palette" : topic === "palette" ? "color" : undefined;
  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{heading[locale]}</h1>
      <ComponentApi page={"style-" + topic} english={english} reference={reference[locale]} />
      {related && (
        <a className="guide-link" data-docs-link href={docsHref(styleGuideRoute + "/" + related, locale)}>{topics[related].heading[locale]}</a>
      )}
      {topic === "alignment" && <AlignmentVisuals english={english} />}
      {demo && (
        <section className="example-card">
          <h2 id={`style-${topic}-example`} className="ds-md-heading ds-md-h2">{english ? "Example" : "示例"}</h2>
          <LocalizedExample path={`${demo}.${locale}.tsx`} locale={locale} />
        </section>
      )}
    </main>
  );
}
