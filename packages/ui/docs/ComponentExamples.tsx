import { Fragment, lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { ComponentApi } from "./ComponentApi";
import navigation from "./component-navigation.json";
import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

const demos = import.meta.glob<{ default: ComponentType }>("../src/*/example/**/*.{zh-CN,en-US}.tsx");
const sources = import.meta.glob<string>("../src/*/example/**/*.{zh-CN,en-US}.tsx", { query: "?raw", import: "default" });
const exampleGuides = import.meta.glob<string>("../src/*/docs/examples.{zh-CN,en-US}.md", { eager: true, query: "?raw", import: "default" });
const lazyDemos: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.entries(demos).map(([path, loader]) => [path, lazy(loader)]),
);
type ExampleLocale = "zh-CN" | "en-US";

function inlineCode(text: string) {
  return text.split(/`([^`]+)`/).map((part, index) =>
    index % 2 ? <code key={index} className="ds-md-code">{part}</code> : part,
  );
}

function componentGuide(id: string, locale: ExampleLocale) {
  const guidePath = `../src/${id}/docs/examples.${locale}.md`;
  const guide = exampleGuides[guidePath];
  if (!guide) return;
  const [rawIntro = "", ...rawGroups] = guide.trim().split(/^## /m);
  return {
    intro: rawIntro.trim(),
    groups: rawGroups.filter(Boolean).map((group, index) => {
      const [heading, ...entries] = group.trim().split(/^### /m);
      const anchor = /\s+\{#([a-z0-9-]+)\}$/.exec(heading.trim());
      return {
        id: anchor?.[1] ?? `${id}-chapter-${index + 1}`,
        title: heading.trim().replace(anchor?.[0] ?? "", ""),
        entries: entries.map(entry => {
          const [heading, ...lines] = entry.trim().split("\n");
          const body = lines.join("\n");
          const demo = /^<demo src="([^"]+)"><\/demo>\s*$/m.exec(body);
          if (!demo) throw new Error("Missing demo reference for " + heading);
          const sourcePath = ".." + new URL(demo[1], new URL(guidePath, "file:///docs/")).pathname;
          if (!demos[sourcePath] || !sources[sourcePath]) throw new Error("Unknown demo " + sourcePath);
          const name = sourcePath.split("/").at(-1)?.replace(/\.(zh-CN|en-US)\.tsx$/, "");
          return { id: `${id}-${name}`, heading, path: sourcePath, description: body.replace(demo[0], "").trim() };
        }),
      };
    }),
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
  return <LocaleProvider locale={locale} messages={{"en-US": enUS, "zh-CN": zhCN}}>
    {guide?.intro && <p className="lead">{inlineCode(guide.intro)}</p>}
    {guide ? guide.groups.map(group => (
      <section id={group.id} key={group.id} className="example-group">
        <h2 className="ds-md-heading ds-md-h2">{group.title}</h2>
        {group.entries.map(entry => (
          <section id={entry.id} className="example-card" key={entry.path}>
            <h3 className="ds-md-heading ds-md-h3">{entry.heading}</h3>
            {entry.description && <p>{entry.description}</p>}
            <LocalizedExample path={entry.path} locale={locale} />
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
  const pascal = componentLinks.find(link => link.route === "components/" + id)?.name ?? id;
  if (english) return pascal;
  const nav = navigation.components.find(item => item.id === id);
  if (!nav) return pascal;
  return nav.name.startsWith(pascal) ? nav.name : `${pascal} ${nav.name}`;
}

export function ComponentExamples({route, english}: {route: string; english: boolean}) {
  const id = route.slice("components/".length);
  return <main className="ds-md-doc" lang={english ? "en-US" : "zh-CN"}>
    <h1 className="ds-md-heading ds-md-h1">{componentTitle(id, english)}</h1>
    <ExampleChapters id={id} english={english} />
    <ComponentApi page={id} english={english} />
  </main>;
}
