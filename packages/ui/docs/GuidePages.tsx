import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import {
  parseDocFlowBlocks,
  renderDocFlowBlock,
  slugifyApiHeading,
  stripInlineSyntax,
  type ApiOutlineItem,
  type DocFlowBlock,
} from "./ComponentApi";
import { LocalizedExample } from "./ComponentExamples";
import {
  browserAdaptationGuideRoute,
  changelogRoute,
  configurationGuideRoute,
  controlledGuideRoute,
  designTokensGuideRoute,
  emptyValuesGuideRoute,
  homeGuideRoute,
  ssrGuideRoute,
  zodValidationGuideRoute,
} from "./doc-routes";

import changelogRaw from "../CHANGELOG.md?raw";
import browserAdaptationEn from "./guides/browser-adaptation.en-US.md?raw";
import browserAdaptationZh from "./guides/browser-adaptation.zh-CN.md?raw";
import configurationEn from "./guides/configuration.en-US.md?raw";
import configurationZh from "./guides/configuration.zh-CN.md?raw";
import controlledEn from "./guides/controlled-uncontrolled.en-US.md?raw";
import controlledZh from "./guides/controlled-uncontrolled.zh-CN.md?raw";
import designTokensEn from "./guides/design-tokens.en-US.md?raw";
import designTokensZh from "./guides/design-tokens.zh-CN.md?raw";
import emptyValuesEn from "./guides/empty-values.en-US.md?raw";
import emptyValuesZh from "./guides/empty-values.zh-CN.md?raw";
import homeEn from "./guides/home.en-US.md?raw";
import homeZh from "./guides/home.zh-CN.md?raw";
import ssrEn from "./guides/server-side-rendering.en-US.md?raw";
import ssrZh from "./guides/server-side-rendering.zh-CN.md?raw";
import themesGuideEn from "./themes/guide.en-US.md?raw";
import themesGuideZh from "./themes/guide.zh-CN.md?raw";
import zodValidationEn from "./guides/zod-validation.en-US.md?raw";
import zodValidationZh from "./guides/zod-validation.zh-CN.md?raw";

export function themesGuideReference(english: boolean) {
  return english ? themesGuideEn : themesGuideZh;
}

export const richGuideRoutes = [
  homeGuideRoute,
  configurationGuideRoute,
  controlledGuideRoute,
  emptyValuesGuideRoute,
  zodValidationGuideRoute,
  designTokensGuideRoute,
  browserAdaptationGuideRoute,
  ssrGuideRoute,
  changelogRoute,
] as const;

export type RichGuideRoute = (typeof richGuideRoutes)[number];

export function isRichGuideRoute(route: string): route is RichGuideRoute {
  return (richGuideRoutes as readonly string[]).includes(route);
}

const cleanChangelog = changelogRaw.replace(/^#\s+[^\n]+\r?\n+/, "");

const guideRegistry: Record<
  RichGuideRoute,
  {
    prefix: string;
    heading: { "zh-CN": string; "en-US": string };
    markdown: { "zh-CN": string; "en-US": string };
  }
> = {
  [homeGuideRoute]: {
    prefix: "home",
    heading: { "zh-CN": "基本介绍", "en-US": "Introduction" },
    markdown: { "zh-CN": homeZh, "en-US": homeEn },
  },
  [configurationGuideRoute]: {
    prefix: "configuration",
    heading: { "zh-CN": "默认值与全局配置", "en-US": "Defaults and global configuration" },
    markdown: { "zh-CN": configurationZh, "en-US": configurationEn },
  },
  [controlledGuideRoute]: {
    prefix: "controlled",
    heading: {
      "zh-CN": "受控、非受控与清空值：从操作结果理解",
      "en-US": "Controlled, uncontrolled, and clear values",
    },
    markdown: { "zh-CN": controlledZh, "en-US": controlledEn },
  },
  [emptyValuesGuideRoute]: {
    prefix: "empty-values",
    heading: {
      "zh-CN": "空值识别、清空输出与阅读空文案",
      "en-US": "Empty recognition, clear output, and reading placeholders",
    },
    markdown: { "zh-CN": emptyValuesZh, "en-US": emptyValuesEn },
  },
  [zodValidationGuideRoute]: {
    prefix: "zod-validation",
    heading: { "zh-CN": "Zod 验证", "en-US": "Zod Validation" },
    markdown: { "zh-CN": zodValidationZh, "en-US": zodValidationEn },
  },
  [designTokensGuideRoute]: {
    prefix: "design-tokens",
    heading: {
      "zh-CN": "Design Token 与 CSS 变量",
      "en-US": "Design Tokens and CSS Variables",
    },
    markdown: { "zh-CN": designTokensZh, "en-US": designTokensEn },
  },
  [browserAdaptationGuideRoute]: {
    prefix: "browser-adaptation",
    heading: { "zh-CN": "浏览器适配", "en-US": "Browser Adaptation" },
    markdown: { "zh-CN": browserAdaptationZh, "en-US": browserAdaptationEn },
  },
  [ssrGuideRoute]: {
    prefix: "ssr",
    heading: { "zh-CN": "服务端渲染", "en-US": "Server-Side Rendering" },
    markdown: { "zh-CN": ssrZh, "en-US": ssrEn },
  },
  [changelogRoute]: {
    prefix: "changelog",
    heading: { "zh-CN": "变更记录", "en-US": "Changelog" },
    markdown: { "zh-CN": cleanChangelog, "en-US": cleanChangelog },
  },
};

function parseRichGuide(prefix: string, markdown: string): {
  blocks: DocFlowBlock[];
  outline: ApiOutlineItem[];
} {
  const rawBlocks = parseDocFlowBlocks(markdown, { allowDemos: true });
  const seen = new Map<string, number>();
  const outline: ApiOutlineItem[] = [];

  const blocks = rawBlocks.map((block): DocFlowBlock => {
    if (block.kind !== "heading" || block.level === 4) return block;
    const plain = stripInlineSyntax(block.text);
    const slug = block.id ?? `${prefix}-${slugifyApiHeading(plain)}`;
    const count = seen.get(slug) ?? 0;
    seen.set(slug, count + 1);
    const id = count === 0 ? slug : `${slug}-${count + 1}`;
    if (block.level === 2 || block.level === 3) {
      outline.push({ id, level: block.level, title: plain });
    }
    return { ...block, id };
  });

  return { blocks, outline };
}

export function RichGuideOutline({
  route,
  english,
  activeId,
}: {
  route: RichGuideRoute;
  english: boolean;
  activeId?: string;
}) {
  const locale = english ? "en-US" : "zh-CN";
  const entry = guideRegistry[route];
  const { outline } = parseRichGuide(entry.prefix, entry.markdown[locale]);
  if (!outline.length) return null;

  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      {outline.map((item) => {
        const className =
          item.level === 3
            ? activeId === item.id
              ? "toc-sub active"
              : "toc-sub"
            : activeId === item.id
              ? "active"
              : undefined;
        return (
          <a key={item.id} href={`#${item.id}`} className={className}>
            {item.title}
          </a>
        );
      })}
    </>
  );
}

export function RichGuidePage({
  route,
  english,
}: {
  route: RichGuideRoute;
  english: boolean;
}) {
  const locale = english ? "en-US" : "zh-CN";
  const entry = guideRegistry[route];
  const { blocks } = parseRichGuide(entry.prefix, entry.markdown[locale]);
  const hasDemos = blocks.some((block) => block.kind === "demo");

  const content = blocks.map((block, index) => {
    if (block.kind === "demo") {
      return (
        <div key={`demo-${index}`} className="example-card">
          <LocalizedExample path={block.src} locale={locale} />
        </div>
      );
    }
    return renderDocFlowBlock(block, String(index));
  });

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{entry.heading[locale]}</h1>
      {hasDemos ? (
        <LocaleProvider locale={locale} messages={{ "en-US": enUS, "zh-CN": zhCN }}>
          {content}
        </LocaleProvider>
      ) : (
        content
      )}
    </main>
  );
}
