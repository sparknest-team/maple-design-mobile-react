import { Fragment, lazy, Suspense, type ComponentType, type LazyExoticComponent, type ReactNode } from "react";
import {
  apiText,
  ComponentApi,
  parseDocFlowBlocks,
  renderDocFlowBlock,
  slugifyApiHeading,
  stripInlineSyntax,
  type DocFlowBlock,
} from "./ComponentApi";
import navigation from "./component-navigation.json";
import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import themesGuideEn from "./themes/guide.en-US.md?raw";
import themesGuideZh from "./themes/guide.zh-CN.md?raw";

function themesGuideReference(english: boolean) {
  return english ? themesGuideEn : themesGuideZh;
}

const demos = import.meta.glob<{ default: ComponentType }>("../src/*/example/**/*.{zh-CN,en-US}.tsx");
const sources = import.meta.glob<string>("../src/*/example/**/*.{zh-CN,en-US}.tsx", { query: "?raw", import: "default" });
const exampleGuides = import.meta.glob<string>("../src/*/docs/examples.{zh-CN,en-US}.md", { eager: true, query: "?raw", import: "default" });
const lazyDemos: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.entries(demos).map(([path, loader]) => [path, lazy(loader)]),
);
type ExampleLocale = "zh-CN" | "en-US";

type ResolvedExampleBlock = Exclude<DocFlowBlock, { kind: "demo" }> | { kind: "demo"; path: string; name: string };

function splitMarkdownSections(markdown: string, level: 2 | 3): { lead: string; sections: Array<{ heading: string; body: string }> } {
  const prefix = "#".repeat(level) + " ";
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const leadLines: string[] = [];
  const sections: Array<{ heading: string; bodyLines: string[] }> = [];
  let current: { heading: string; bodyLines: string[] } | undefined;
  let fence = "";

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1];
      else if (trimmed.startsWith(fence)) fence = "";
    }
    if (!fence && line.startsWith(prefix) && line[level] === " ") {
      current = { heading: line.slice(prefix.length).trim(), bodyLines: [] };
      sections.push(current);
      continue;
    }
    if (current) current.bodyLines.push(line);
    else leadLines.push(line);
  }

  return {
    lead: leadLines.join("\n").trim(),
    sections: sections.map(section => ({ heading: section.heading, body: section.bodyLines.join("\n").trim() })),
  };
}

function resolveGuideBlocks(guidePath: string, markdown: string): ResolvedExampleBlock[] {
  return parseDocFlowBlocks(markdown, { allowDemos: true }).map(block => {
    if (block.kind !== "demo") return block;
    const sourcePath = ".." + new URL(block.src, new URL(guidePath, "file:///docs/")).pathname;
    if (!demos[sourcePath] || !sources[sourcePath]) throw new Error("Unknown demo " + sourcePath);
    const name = sourcePath.split("/").at(-1)?.replace(/\.(zh-CN|en-US)\.tsx$/, "") ?? "demo";
    return { kind: "demo", path: sourcePath, name };
  });
}

function componentGuide(id: string, locale: ExampleLocale) {
  const guidePath = `../src/${id}/docs/examples.${locale}.md`;
  const guide = exampleGuides[guidePath];
  if (!guide) return;
  const seenIds = new Map<string, number>();
  const uniqueId = (base: string) => {
    const count = seenIds.get(base) ?? 0;
    seenIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const top = splitMarkdownSections(guide.trim(), 2);
  const introBlocks = resolveGuideBlocks(guidePath, top.lead);
  const groups = top.sections.map((groupSection, index) => {
    const anchor = /\s+\{#([a-z0-9-]+)\}$/.exec(groupSection.heading);
    const rawTitle = groupSection.heading.replace(anchor?.[0] ?? "", "").trim();
    const title = stripInlineSyntax(rawTitle);
    const groupId = uniqueId(anchor?.[1] ?? `${id}-chapter-${index + 1}`);
    const sub = splitMarkdownSections(groupSection.body, 3);
    const introBlocks = resolveGuideBlocks(guidePath, sub.lead);
    const entries = sub.sections.map(entrySection => {
      const entryAnchor = /\s+\{#([a-z0-9-]+)\}$/.exec(entrySection.heading);
      const rawHeading = entrySection.heading.replace(entryAnchor?.[0] ?? "", "").trim();
      const heading = stripInlineSyntax(rawHeading);
      const blocks = resolveGuideBlocks(guidePath, entrySection.body);
      const firstDemo = blocks.find((block): block is Extract<ResolvedExampleBlock, { kind: "demo" }> => block.kind === "demo");
      const baseId = entryAnchor?.[1] ?? (firstDemo ? `${id}-${firstDemo.name}` : `${id}-${slugifyApiHeading(heading)}`);
      return {
        id: uniqueId(baseId),
        heading,
        rawHeading,
        blocks,
      };
    });
    return {
      id: groupId,
      title,
      rawTitle,
      introBlocks,
      entries,
    };
  });

  return {
    introBlocks,
    groups,
  };
}

const groups = new Map<string, string[]>();
for (const path of Object.keys(demos).sort()) {
  if (!path.endsWith(".zh-CN.tsx")) continue;
  const component = path.split("/")[2];
  const paths = groups.get(component) ?? [];
  paths.push(path);
  groups.set(component, paths);
}

export const componentLinks = [...groups.keys()].sort().map(id => ({
  route: "components/" + id,
  name: id.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(""),
}));

export function LocalizedExample({path, locale}: {path: string; locale: ExampleLocale}) {
  const Demo = lazyDemos[path];
  return (
    <>
      <div className="docs-demo-content">
        <Suspense fallback={<div className="docs-demo-loading" aria-busy="true" />}>
          <Demo />
        </Suspense>
      </div>
      <DemoSource locale={locale} loadSource={sources[path]} sourcePath={path.slice(2)} collapsible />
    </>
  );
}

export function ExampleOutline({id, english, route, activeId}: {id: string; english: boolean; route?: string; activeId?: string}) {
  const guide = componentGuide(id, english ? "en-US" : "zh-CN");
  if (!guide) return null;
  const prefix = "#" + (route ? route + "/" : "");
  return <>
    <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
    {guide.groups.map(group => (
      <Fragment key={group.id}>
        <a href={prefix + group.id} className={activeId === group.id ? "active" : undefined}>{group.title}</a>
        {group.entries.map(entry => (
          <a key={entry.id} href={prefix + entry.id} className={activeId === entry.id ? "toc-sub active" : "toc-sub"}>{entry.heading}</a>
        ))}
      </Fragment>
    ))}
  </>;
}

export function ExampleChapters({id, english}: {id: string; english: boolean}) {
  const locale = english ? "en-US" : "zh-CN";
  const guide = componentGuide(id, locale);
  function renderExampleBlock(block: ResolvedExampleBlock, key: string): ReactNode {
    if (block.kind === "demo") {
      return (
        <div className="example-card" key={key}>
          <LocalizedExample path={block.path} locale={locale} />
        </div>
      );
    }
    return renderDocFlowBlock(block, key);
  }
  return <LocaleProvider locale={locale} messages={{"en-US": enUS, "zh-CN": zhCN}}>
    {guide?.introBlocks.map((block, index) => renderExampleBlock(block, `intro-${index}`))}
    {guide ? guide.groups.map(group => (
      <section id={group.id} key={group.id} className="example-group">
        <h2 className="ds-md-heading ds-md-h2">{apiText(group.rawTitle)}</h2>
        {group.introBlocks.map((block, index) => renderExampleBlock(block, `${group.id}-intro-${index}`))}
        {group.entries.map(entry => (
          <section id={entry.id} className="example-entry" key={entry.id}>
            <h3 className="ds-md-heading ds-md-h3">{apiText(entry.rawHeading)}</h3>
            {entry.blocks.map((block, index) => renderExampleBlock(block, `${entry.id}-${index}`))}
          </section>
        ))}
      </section>
    )) : groups.get(id)?.map(zhPath => {
      const path = english ? zhPath.replace(/\.zh-CN\.tsx$/, ".en-US.tsx") : zhPath;
      return <section className="example-card" key={path}><LocalizedExample path={path} locale={locale} /></section>;
    })}
  </LocaleProvider>;
}

function componentTitle(id: string, english: boolean) {
  if (id === "themes") return english ? "Theme Customization" : "主题定制";
  const pascal = componentLinks.find(link => link.route === "components/" + id)?.name ?? id;
  if (english) return pascal;
  const nav = navigation.components.find(item => item.id === id);
  if (!nav) return pascal;
  return nav.name.startsWith(pascal) ? nav.name : `${pascal} ${nav.name}`;
}

export function ComponentExamples({route, english}: {route: string; english: boolean}) {
  const id = route.slice("components/".length);
  const customRef = id === "themes" ? themesGuideReference(english) : undefined;
  return <main id={id} className="ds-md-doc" lang={english ? "en-US" : "zh-CN"}>
    <h1 className="ds-md-heading ds-md-h1">{componentTitle(id, english)}</h1>
    <ExampleChapters id={id} english={english} />
    <ComponentApi page={id} english={english} reference={customRef} />
  </main>;
}
