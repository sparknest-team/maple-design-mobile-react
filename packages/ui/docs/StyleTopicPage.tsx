import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { LocalizedExample } from "./ComponentExamples";
import { docsHref, styleGuideRoute, styleTopics, type StyleTopic } from "./doc-routes";

import utilitiesChinese from "./style-topics/utilities.zh-CN.md?raw";
import utilitiesEnglish from "./style-topics/utilities.en-US.md?raw";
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

export type ExtendedStyleTopic = StyleTopic | "utilities";

const topics: Record<
  ExtendedStyleTopic,
  {
    heading: { "zh-CN": string; "en-US": string };
    reference: { "zh-CN": string; "en-US": string };
    demo?: string;
    exampleAnchor?: string;
  }
> = {
  utilities: {
    heading: { "zh-CN": "工具类总览", "en-US": "Utilities Overview" },
    reference: { "zh-CN": utilitiesChinese, "en-US": utilitiesEnglish },
    demo: "../src/utilities/example/basic",
    exampleAnchor: "utilities",
  },
  color: {
    heading: { "zh-CN": "颜色工具类", "en-US": "Color Utilities" },
    reference: { "zh-CN": colorChinese, "en-US": colorEnglish },
    demo: "../src/color/example/basic",
  },
  palette: {
    heading: { "zh-CN": "色板 Palette", "en-US": "Palette" },
    reference: { "zh-CN": paletteChinese, "en-US": paletteEnglish },
    demo: "../src/palette/example/basic",
  },
  typography: {
    heading: { "zh-CN": "字体排版 Typography", "en-US": "Typography" },
    reference: { "zh-CN": typographyChinese, "en-US": typographyEnglish },
    demo: "../src/typography/example/basic",
  },
  elevation: {
    heading: { "zh-CN": "海拔 Elevation", "en-US": "Elevation" },
    reference: { "zh-CN": elevationChinese, "en-US": elevationEnglish },
    demo: "../src/style/example/basic",
  },
  "atomic-css": {
    heading: { "zh-CN": "原子化配置", "en-US": "Atomic CSS Setup" },
    reference: { "zh-CN": atomicCssChinese, "en-US": atomicCssEnglish },
    demo: "../src/atomic-css/example/basic",
  },
  "atomic-usage": {
    heading: { "zh-CN": "常用写法", "en-US": "Common Utilities" },
    reference: { "zh-CN": atomicUsageChinese, "en-US": atomicUsageEnglish },
    demo: "../src/atomic-usage/example/basic",
  },
  alignment: {
    heading: { "zh-CN": "容器与表单对齐", "en-US": "Container & Form Alignment" },
    reference: { "zh-CN": alignmentChinese, "en-US": alignmentEnglish },
  },
};

export function StyleTopicLinks({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <ul>
      {styleTopics.map(topic => (
        <li key={topic}>
          <a className="guide-link" data-docs-link href={docsHref(styleGuideRoute + "/" + topic, locale)}>
            {topics[topic].heading[locale]}
          </a>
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
  topic: ExtendedStyleTopic;
  activeId?: string;
}) {
  const locale = english ? "en-US" : "zh-CN";
  const { reference, demo, exampleAnchor } = topics[topic];
  const anchorId = exampleAnchor ?? `style-${topic}-example`;
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page={"style-" + topic}
        english={english}
        activeId={activeId}
        reference={reference[locale]}
      />
      {demo && (
        <>
          <a href={`#${anchorId}`} className={activeId === anchorId ? "active" : undefined}>
            {english ? "Basic examples" : "基础示例"}
          </a>
          <a
            href={`#${anchorId}-basic`}
            className={activeId === `${anchorId}-basic` ? "toc-sub active" : "toc-sub"}
          >
            {english ? "Basic usage" : "基础用法"}
          </a>
        </>
      )}
    </>
  );
}

export function StyleTopicPage({ english, topic }: { english: boolean; topic: ExtendedStyleTopic }) {
  const locale = english ? "en-US" : "zh-CN";
  const { heading, reference, demo, exampleAnchor } = topics[topic];
  const anchorId = exampleAnchor ?? `style-${topic}-example`;

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{heading[locale]}</h1>
      <ComponentApi page={"style-" + topic} english={english} reference={reference[locale]} />
      {topic === "alignment" && <AlignmentVisuals english={english} />}
      {demo && (
        <>
          <h2 id={anchorId} className="ds-md-heading ds-md-h2">
            {english ? "Basic examples" : "基础示例"}
          </h2>
          <h3 id={`${anchorId}-basic`} className="ds-md-heading ds-md-h3">
            {english ? "Basic usage" : "基础用法"}
          </h3>
          <section className="example-card">
            <LocalizedExample path={`${demo}.${locale}.tsx`} locale={locale} />
          </section>
        </>
      )}
    </main>
  );
}
