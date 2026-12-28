import { IconGithub, IconLanguage, IconPalette } from "@maple-design/icons-react";
import { ComponentExamples, ExampleChapters, ExampleOutline, componentLinks } from "./ComponentExamples";
import { DocsNavigation, DocsSearch, MobilePreview, type DocsSearchItem } from "@sparknest/ui-doc-preview-react";
import "@sparknest/ui-doc-preview-react/style.css";
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { useDocsLocale } from "./i18n/use-docs-locale";
import navigation from "./component-navigation.json";
import { alarmPracticeRoute, approvalPracticeRoute, cardPracticeRoute, dashboardPracticeRoute, dedicatedComponentPages, detailPracticeRoute, docsHref, formPracticeRoute, i18nGuideRoute, importOnDemandGuideRoute, platformGuideRoute, isPracticeRoute, isToolsGuideRoute, listPracticeRoute, localizeDocsPath, mcpGuideRoute, practicePages, practicesRoute, quickstartRoute, readDocsLocation, referenceGuideRoute, resultPracticeRoute, schedulePracticeRoute, skillsGuideRoute, strategyPracticeRoute, styleGuideRoute, styleGuideSection, styleTopics, styleUtilitiesRoute, toolsReferenceGuideRoute, toolsRoute, warehousePracticeRoute } from "./doc-routes";
import brandLogo from "./brand-logo.png";
import { Themes } from "../src/themes";
import InputPage from "./InputPage";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { HeaderSelect } from "./HeaderSelect";
import I18nGuidePage, { I18nGuideOutline } from "./I18nGuidePage";
import ImportOnDemandPage, { ImportOnDemandOutline } from "./ImportOnDemandPage";
import PlatformGuidePage, { PlatformGuideOutline } from "./PlatformGuidePage";
import { ToolsGuideOutline, ToolsGuideView, toolsNavItems, type ToolsPageId } from "./ToolsGuidePages";
import { PracticesOutline, PracticesPage } from "./PracticesPage";
import QuickstartPage, { QuickstartOutline } from "./QuickstartPage";
import StyleGuide, { StyleGuideOutline } from "./StyleGuide";
import { temporalPageFor, temporalPageIds, temporalPages, temporalRoute, TemporalPage } from "./TemporalPage";

const themes = [
  { value: "light", brand: "default", mode: "light", zh: "默认亮色", en: "Default Light" },
  { value: "dark", brand: "default", mode: "dark", zh: "默认暗色", en: "Default Dark" },
  { value: "firefly-light", brand: "firefly", mode: "light", zh: "Firefly 萤火虫", en: "Firefly Light" },
  { value: "firefly-dark", brand: "firefly", mode: "dark", zh: "Firefly 萤火虫暗色", en: "Firefly Dark" },
] as const;

const componentHome = "components/button";
const dedicatedPages = new Set(dedicatedComponentPages);

const startNavGroups: ReadonlyArray<{
  id: string;
  zh: string;
  en: string;
  items: ReadonlyArray<{ route: string; zh: string; en: string }>;
}> = [
  {
    id: "start",
    zh: "开始使用",
    en: "Getting started",
    items: [
      { route: quickstartRoute, zh: "安装与快速开始", en: "Installation and quick start" },
      { route: importOnDemandGuideRoute, zh: "按需引入", en: "Import on demand" },
      { route: platformGuideRoute, zh: "平台选择与兼容性", en: "Platforms and compatibility" },
    ],
  },
  {
    id: "conventions",
    zh: "配置与约定",
    en: "Configuration and conventions",
    items: [
      { route: i18nGuideRoute, zh: "国际化", en: "Internationalization" },
      { route: `${styleGuideRoute}/alignment`, zh: "容器与表单对齐", en: "Container and form alignment" },
    ],
  },
  {
    id: "foundations",
    zh: "主题与设计基础",
    en: "Themes and foundations",
    items: [
      { route: styleGuideRoute, zh: "设计变量", en: "Design Tokens" },
      { route: "components/themes", zh: "主题定制", en: "Theme customization" },
      { route: `${styleGuideRoute}/palette`, zh: "色板", en: "Palette" },
      { route: `${styleGuideRoute}/typography`, zh: "字体排版", en: "Typography" },
      { route: `${styleGuideRoute}/elevation`, zh: "阴影与层级", en: "Elevation" },
    ],
  },
  {
    id: "utilities",
    zh: "原子化与工具类",
    en: "Utilities and atomic CSS",
    items: [
      { route: styleUtilitiesRoute, zh: "工具类总览", en: "Utilities overview" },
      { route: `${styleGuideRoute}/color`, zh: "颜色工具类", en: "Color utilities" },
      { route: `${styleGuideRoute}/atomic-css`, zh: "原子化配置", en: "Atomic CSS setup" },
      { route: `${styleGuideRoute}/atomic-usage`, zh: "常用写法", en: "Common patterns" },
    ],
  },
  {
    id: "practices",
    zh: "业务场景",
    en: "Business scenarios",
    items: [
      { route: practicesRoute, zh: "页面总览", en: "Page templates" },
      { route: dashboardPracticeRoute, zh: "移动工作台看板", en: "Operations dashboard" },
      { route: listPracticeRoute, zh: "移动查询列表页", en: "Query list" },
      { route: cardPracticeRoute, zh: "移动资源卡片页", en: "Resource cards" },
      { route: detailPracticeRoute, zh: "移动业务详情页", en: "Business detail" },
      { route: formPracticeRoute, zh: "移动分步表单页", en: "Step form" },
      { route: resultPracticeRoute, zh: "结果与异常页", en: "Results and recovery" },
      { route: alarmPracticeRoute, zh: "移动告警与现场排障", en: "Alarms and tickets" },
      { route: approvalPracticeRoute, zh: "移动审批与流程流转", en: "Approvals and workflows" },
      { route: warehousePracticeRoute, zh: "移动仓配与扫码流转", en: "Warehouse and asset flow" },
      { route: strategyPracticeRoute, zh: "移动分类与策略微调", en: "Category tree and policy config" },
      { route: schedulePracticeRoute, zh: "现场巡检排班与签字", en: "Inspection scheduling" },
    ],
  },
];

function componentRoute(route: string) {
  return dedicatedPages.has(route) ? "components/" + route : route;
}

function componentAnchor(hash: string) {
  const temporal = temporalRoute(hash);
  if (temporal) return temporal.anchor;
  const [section, id, anchor] = hash.split("/");
  if (section === "components" && dedicatedPages.has(id)) {
    return anchor ?? id;
  }
  return hash;
}

function repeatOutlineJump(event: MouseEvent<HTMLElement>) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href^='#']");
  if (!link || link.hash !== window.location.hash) return;
  const hash = link.hash.slice(1);
  const id = temporalRoute(hash)?.anchor ?? hash.split("/").at(-1);
  const target = id ? document.getElementById(id) : undefined;
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView();
}

const demoLinks = componentLinks.filter(({route}) => {
  const id = route.split("/")[1];
  return id !== "input" && id !== "button" && !styleGuideSection(route) && !temporalPageFor(id) && !(styleTopics as readonly string[]).includes(id);
});


const available = new Map([
  ["button", {route: "button", name: "Button"}],
  ["input", {route: "input", name: "Input"}],
  ...temporalPageIds.map(id => [id, {route: id, name: temporalPages[id].name}] as const),
  ...demoLinks.map(link => [link.route.split("/")[1], link] as const),
] as const);
const catalogIds = new Set(navigation.components.map(component => component.id));
const groupedNavigation = navigation.groups.flatMap(group => {
  const links = navigation.components.flatMap(component => {
    if (component.group !== group.id) return [];
    const link = available.get(component.id);
    if (!link) return [];
    const name = component.name.startsWith(link.name) ? component.name : link.name + " " + component.name;
    return [{...link, label: name}];
  });
  return links.length ? [{...group, links}] : [];
});
const additionalLinks = Array.from(available, ([id, link]) => ({id, ...link}))
  .filter(link => !catalogIds.has(link.id))
  .map(link => ({...link, label: link.name}));
if (additionalLinks.length) groupedNavigation.push({
  id: "additional", label: "补充示例", en: "Additional examples", links: additionalLinks,
});

function currentPage(hash: string, fallback = "button") {
  if (hash === quickstartRoute) return "start";
  if (hash === toolsRoute) return "tools";
  if (hash === referenceGuideRoute || hash === mcpGuideRoute || hash === skillsGuideRoute || hash === toolsReferenceGuideRoute) return hash;
  if (isPracticeRoute(hash)) return hash;
  if (hash === i18nGuideRoute || hash === importOnDemandGuideRoute || hash === platformGuideRoute) return hash;
  if (styleGuideSection(hash)) return styleGuideRoute;
  const [section, id] = hash.split("/");
  if (section === "components" && dedicatedPages.has(id)) return id;
  const temporalPage = temporalRoute(hash)?.page;
  if (temporalPage) return temporalPage;
  const examplesRoute = hash.split("/", 2).join("/");
  if (demoLinks.some(link => link.route === examplesRoute)) return examplesRoute;
  if (hash === "start" || hash === "tools") return hash;
  if (hash.startsWith("input")) return "input";
  if (hash.startsWith("button-") || ["button", "basic", "appearance", "events", "loading", "group"].includes(hash)) return "button";
  return fallback;
}

function readPreference(name: "language" | "direction" | "theme") {
  try {
    return localStorage.getItem(`maple-react-docs-${name}`);
  } catch {
    return null;
  }
}

export default function Docs() {
  const [{hash, page}, setRoute] = useState(() => {
    const {hash} = readDocsLocation(window.location);
    return {hash, page: currentPage(hash)};
  });
  const [temporalEnglish, setTemporalEnglish] = useState(() => (readDocsLocation(window.location).language ?? readPreference("language")) === "en-US");
  const language = temporalEnglish ? "en-US" : "zh-CN";
  useDocsLocale(language);
  const href = (route: string) => docsHref(route, language);
  const anchor = componentAnchor(hash);
  const temporalPage = temporalPageIds.find(id => id === page);
  const examplesPage = page.startsWith("components/");
  const exampleComponent = examplesPage ? page.slice("components/".length) : "";
  const practice = isPracticeRoute(page);
  const toolsPage = page === "tools" || isToolsGuideRoute(page) ? (page as ToolsPageId) : undefined;
  const section = page === "start" || page === styleGuideRoute || page === i18nGuideRoute || page === importOnDemandGuideRoute || page === platformGuideRoute || practice || page === "components/themes" ? "start" : toolsPage ? "tools" : "components";
  const activeStyleSection = page === styleGuideRoute ? (styleGuideSection(hash) ?? "style") : undefined;
  const activeStartRoute =
    page === "start"
      ? quickstartRoute
      : page === styleGuideRoute
        ? activeStyleSection === "style"
          ? styleGuideRoute
          : `${styleGuideRoute}/${activeStyleSection}`
        : page;

  const updateRoute = useCallback(() => {
    const {hash: nextHash, language} = readDocsLocation(window.location);
    setRoute(previous => ({hash: nextHash, page: currentPage(nextHash, previous.page)}));
    if (language) setTemporalEnglish(language === "en-US");
  }, []);

  useEffect(() => {
    const { pathname, search, hash } = window.location;
    if (readDocsLocation({ pathname, hash }).language || hash || !/\/(?:index\.html)?$/.test(pathname)) return;
    if (/\/(?:zh-CN|en-US)\//.test(pathname)) return;
    const localized = localizeDocsPath(pathname, language);
    if (localized && localized !== pathname) {
      window.history.replaceState(window.history.state, "", localized + search);
    }
    // Only normalize a bare docs root URL on initial mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback((url: string) => {
    window.history.pushState(null, "", url);
    updateRoute();
  }, [updateRoute]);

  useEffect(() => {
    function followDocsLink(event: globalThis.MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-docs-link][href^="/"]');
      if (!link || link.origin !== window.location.origin) return;
      event.preventDefault();
      if (link.href !== window.location.href) navigate(link.href);
    }
    document.addEventListener("click", followDocsLink);
    window.addEventListener("hashchange", updateRoute);
    window.addEventListener("popstate", updateRoute);
    return () => {
      document.removeEventListener("click", followDocsLink);
      window.removeEventListener("hashchange", updateRoute);
      window.removeEventListener("popstate", updateRoute);
    };
  }, [navigate, updateRoute]);

  useEffect(() => {
    const styleSection = styleGuideSection(hash);
    if (styleSection === "utilities") {
      document.getElementById("utilities")?.scrollIntoView();
    } else if (examplesPage && hash.startsWith(page + "/")) {
      const targetId = hash.slice(page.length + 1);
      const frame = requestAnimationFrame(() =>
        (document.getElementById(targetId) ?? document.getElementById(exampleComponent + "-" + targetId))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    } else if (hash === page || hash === "components/" + page || hash === quickstartRoute || hash === toolsRoute || styleSection) {
      window.scrollTo(0, 0);
    } else if (hash.startsWith("components/" + page + "/") || temporalPage === page || /^(button-|input-)/.test(anchor)) {
      (document.getElementById(anchor) ?? document.getElementById(page + "-" + anchor))?.scrollIntoView();
    }
  }, [anchor, exampleComponent, examplesPage, hash, page, temporalPage]);
  const tocRef = useRef<HTMLElement>(null);
  const [activeOutlineId, setActiveOutlineId] = useState("");
  useEffect(() => {
    function resolveAnchorId(href: string) {
      const value = href.replace(/^#/, "");
      return temporalRoute(value)?.anchor ?? value.split("/").at(-1) ?? "";
    }
    function syncActive() {
      const nav = tocRef.current;
      if (!nav) return;
      const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
      if (!links.length) {
        setActiveOutlineId("");
        return;
      }
      const ids = links.map((link) => resolveAnchorId(link.getAttribute("href") ?? "")).filter(Boolean);
      let current = ids[0] ?? "";
      for (const id of ids) {
        const target = document.getElementById(id);
        if (!target) continue;
        if (target.getBoundingClientRect().top <= 120) {
          current = id;
        } else {
          break;
        }
      }
      setActiveOutlineId(current);
    }
    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        syncActive();
      });
    }
    syncActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [page, temporalEnglish, hash]);
  const [theme, setTheme] = useState(() => themes.find(option => option.value === readPreference("theme")) ?? themes[0]);
  const [rtl, setRtl] = useState(() => readPreference("direction") === "rtl");
  useEffect(() => {
    function syncPreference(event: StorageEvent) {
      if (event.key === "maple-react-docs-theme") {
        const selected = themes.find(option => option.value === event.newValue);
        if (selected) setTheme(selected);
      } else if (event.key === "maple-react-docs-direction") {
        setRtl(event.newValue === "rtl");
      } else if (event.key === "maple-react-docs-language" && event.newValue) {
        if (!readDocsLocation(window.location).language) setTemporalEnglish(event.newValue === "en-US");
      }
    }
    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = temporalEnglish ? "en-US" : "zh-CN";
    root.dir = rtl ? "rtl" : "ltr";
    try {
      localStorage.setItem("maple-react-docs-direction", root.dir);
    } catch {
      // The current selection still applies when browser storage is unavailable.
    }
  }, [temporalEnglish, rtl]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute("maple-theme", theme.mode);
    root.dataset.theme = theme.mode;
    root.dataset.docsBrand = theme.brand;
    root.style.setProperty("color-scheme", theme.mode);
    const tokens = theme.brand === "default" ? [] : Object.entries(Themes[theme.brand][theme.mode]);
    for (const [name, value] of tokens) root.style.setProperty(name, value);
    try {
      localStorage.setItem("maple-react-docs-theme", theme.value);
    } catch {
      // The current theme still applies when browser storage is unavailable.
    }
    return () => {
      for (const [name] of tokens) root.style.removeProperty(name);
    };
  }, [theme]);
  const searchItems = useMemo<DocsSearchItem[]>(() => {
    const guideCategory = temporalEnglish ? "Guide" : "指南";
    const practiceTitles = {
      dashboard: temporalEnglish ? "Mobile Operations Board" : "移动工作台看板",
      list: temporalEnglish ? "Mobile Search List" : "移动查询列表页",
      card: temporalEnglish ? "Mobile Resource Cards" : "移动资源卡片页",
      detail: temporalEnglish ? "Mobile Business Detail" : "移动业务详情页",
      form: temporalEnglish ? "Mobile Step Form" : "移动分步表单页",
      result: temporalEnglish ? "Mobile Results & Recovery" : "结果与异常页",
      alarm: temporalEnglish ? "Field Incident Dispatch" : "移动告警与现场排障",
      approval: temporalEnglish ? "Mobile Approvals" : "移动审批与流程流转",
      warehouse: temporalEnglish ? "Depot Asset Handover" : "移动仓配与扫码流转",
      strategy: temporalEnglish ? "Cluster Policy Tuning" : "移动分类与策略微调",
      schedule: temporalEnglish ? "Field Shift Execution" : "现场巡检排班与签字",
    } as const;
    const styleTopicTitles = {
      color: temporalEnglish ? "Color utilities" : "颜色工具类",
      palette: temporalEnglish ? "Color palette" : "色板",
      typography: temporalEnglish ? "Typography styles" : "排版样式",
      elevation: temporalEnglish ? "Elevation" : "阴影层级",
      "atomic-css": temporalEnglish ? "Atomic CSS" : "原子样式",
      "atomic-usage": temporalEnglish ? "Common utility recipes" : "常用原子样式",
      alignment: temporalEnglish ? "Container and form alignment" : "容器与表单对齐",
    } as const;
    const hasThemesInNav = groupedNavigation.some((group) => group.links.some((link) => link.route === "components/themes"));
    return [
      { path: quickstartRoute, title: temporalEnglish ? "Getting started" : "快速上手", category: guideCategory, lang: language },
      { path: importOnDemandGuideRoute, title: temporalEnglish ? "Import on demand" : "按需引入", category: guideCategory, lang: language },
      { path: platformGuideRoute, title: temporalEnglish ? "Platforms and compatibility" : "平台选择与兼容性", category: guideCategory, lang: language },
      { path: styleGuideRoute, title: temporalEnglish ? "Style & Tokens" : "样式与令牌", category: guideCategory, lang: language },
      ...styleTopics.map((topic) => ({
        path: `${styleGuideRoute}/${topic}`,
        title: styleTopicTitles[topic],
        category: guideCategory,
        lang: language,
      })),
      { path: practicesRoute, title: temporalEnglish ? "Business scenarios" : "业务场景", category: guideCategory, lang: language },
      ...practicePages.map((item) => ({
        path: item.route,
        title: practiceTitles[item.id],
        category: guideCategory,
        lang: language,
      })),
      ...(!hasThemesInNav
        ? [{ path: "components/themes", title: temporalEnglish ? "Themes" : "内置主题", category: guideCategory, lang: language }]
        : []),
      { path: i18nGuideRoute, title: temporalEnglish ? "Internationalization" : "国际化", category: guideCategory, lang: language },
      ...toolsNavItems.map((item) => ({
        path: item.route,
        title: temporalEnglish ? item.en : item.zh,
        category: temporalEnglish ? "AI and tools" : "AI 与工具",
        lang: language,
      })),
      ...groupedNavigation.flatMap((group) =>
        group.links.map((link) => ({
          path: componentRoute(link.route),
          title: temporalEnglish ? link.name : link.label,
          category: temporalEnglish ? group.en : group.label,
          lang: language,
        })),
      ),
    ];
  }, [language, temporalEnglish]);

  return (
    <>
      <a href="#main-content" className="ds-skip-link">
        {temporalEnglish ? "Skip to main content" : "跳至主要内容"}
      </a>
      <header className="site-header">
        <a className="brand" aria-label="Maple Design Mobile React" data-docs-link href={href(quickstartRoute)}>
          <img src={brandLogo} alt="" className="site-logo" />
          <strong>Maple Design Mobile <small>React</small></strong>
        </a>
        <DocsNavigation
          className="site-tabs"
          label={temporalEnglish ? "Main navigation" : "主导航"}
          sidebar={
            section === "components" ? (
              <div className="drawer-sidebar-list">
                {groupedNavigation.map(group => (
                  <Fragment key={group.id}>
                    <p className="nav-label">{temporalEnglish ? group.en : group.label}</p>
                    {group.links.map(link => (
                      <a
                        key={link.route}
                        data-docs-link
                        href={href(componentRoute(link.route))}
                        className={page === link.route ? "active" : undefined}
                      >
                        {temporalEnglish ? link.name : link.label}
                      </a>
                    ))}
                  </Fragment>
                ))}
              </div>
            ) : section === "start" ? (
              <div className="drawer-sidebar-list">
                {startNavGroups.map(group => (
                  <Fragment key={group.id}>
                    <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                    {group.items.map(item => (
                      <a
                        key={item.route}
                        data-docs-link
                        href={href(item.route)}
                        className={activeStartRoute === item.route ? "active" : undefined}
                      >
                        {temporalEnglish ? item.en : item.zh}
                      </a>
                    ))}
                  </Fragment>
                ))}
              </div>
            ) : (
              <div className="drawer-sidebar-list">
                <p className="nav-label">{temporalEnglish ? "AI and tools" : "AI 与工具"}</p>
                {toolsNavItems.map(item => (
                  <a
                    key={item.route}
                    data-docs-link
                    href={href(item.route)}
                    className={page === item.pageId ? "active" : undefined}
                  >
                    {temporalEnglish ? item.en : item.zh}
                  </a>
                ))}
              </div>
            )
          }
          extras={
            <>
              <div className="drawer-tool-group">
                <span className="drawer-tool-label">{temporalEnglish ? "Direction" : "阅读方向"}</span>
                <button
                  type="button"
                  className="drawer-tool-pill"
                  onClick={() => setRtl(value => !value)}
                  aria-label={temporalEnglish ? "Switch reading direction" : "切换阅读方向"}
                >
                  {rtl ? "RTL ←" : "LTR →"}
                </button>
              </div>
              <a
                href="https://github.com/sparknest-team/maple-design-mobile-react"
                className="drawer-tool-pill"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
              >
                <IconGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </>
          }
        >
          {[
            { section: "start", route: quickstartRoute, label: temporalEnglish ? "Getting started" : "开始使用" },
            { section: "components", route: componentHome, label: temporalEnglish ? "Components" : "组件" },
            { section: "tools", route: toolsRoute, label: temporalEnglish ? "AI and tools" : "AI 与工具" },
          ].map(entry => (
            <a key={entry.route} data-docs-link href={href(entry.route)}
              aria-current={section === entry.section ? "page" : undefined}>
              {entry.label}
            </a>
          ))}
        </DocsNavigation>
        <div className="site-actions">
          <DocsSearch
            items={searchItems}
            locale={language}
            resolveHref={(item) => href(item.path)}
            onSelect={(item) => navigate(href(item.path))}
          />
          <button type="button" className="site-action site-direction" onClick={() => setRtl(value => !value)} aria-label={temporalEnglish ? "Switch reading direction" : "切换阅读方向"}>
            {rtl ? "RTL ←" : "LTR →"}
          </button>
          <a href="https://github.com/sparknest-team/maple-design-mobile-react" className="site-action site-github"
            target="_blank" rel="noopener noreferrer" aria-label={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
            title={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}>
            <IconGithub aria-hidden="true" />
          </a>
          <HeaderSelect
            label={temporalEnglish ? "Theme" : "主题"}
            icon={<IconPalette aria-hidden="true" />}
            value={theme.value}
            options={themes.map(option => ({ value: option.value, label: temporalEnglish ? option.en : option.zh }))}
            onChange={value => {
              const option = themes.find(entry => entry.value === value);
              if (option) setTheme(option);
            }}
          />
          <HeaderSelect
            label={temporalEnglish ? "Language" : "语言"}
            icon={<IconLanguage aria-hidden="true" />}
            value={temporalEnglish ? "en-US" : "zh-CN"}
            options={[
              { value: "zh-CN", label: "中文" },
              { value: "en-US", label: "English" },
            ]}
            onChange={value => {
              const language = value === "en-US" ? "en-US" : "zh-CN";
              const { pathname, search, hash } = window.location;
              const canonicalRoute = section === "start" ? activeStartRoute : page === "tools" ? toolsRoute : componentRoute(page);
              const localized = localizeDocsPath(pathname, language, canonicalRoute);
              if (localized && localized !== pathname) {
                window.history.replaceState(window.history.state, "", localized + search + hash);
              }
              setTemporalEnglish(language === "en-US");
              try {
                localStorage.setItem("maple-react-docs-language", language);
              } catch {
                // The language still applies in this tab when browser storage is unavailable.
              }
            }}
          />
        </div>
      </header>
      <div id="main-content" tabIndex={-1} style={{ display: "contents" }}>
      {section === "start" ? (
        <div className="layout">
          <div className="mobile-components">
            <label>
              {temporalEnglish ? "Getting started" : "开始使用"}
              <select
                className="mobile-components-select"
                value={href(activeStartRoute)}
                onChange={event => navigate(event.target.value)}
              >
                {startNavGroups.map(group => (
                  <optgroup key={group.id} label={temporalEnglish ? group.en : group.zh}>
                    {group.items.map(item => (
                      <option key={item.route} value={href(item.route)}>
                        {temporalEnglish ? item.en : item.zh}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          </div>
          <nav className="component-sidebar" aria-label={temporalEnglish ? "Getting started navigation" : "开始使用导航"}>
            {startNavGroups.map(group => (
              <Fragment key={group.id}>
                <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                {group.items.map(item => (
                  <a
                    key={item.route}
                    data-docs-link
                    href={href(item.route)}
                    className={activeStartRoute === item.route ? "active" : undefined}
                    aria-current={activeStartRoute === item.route ? "page" : undefined}
                  >
                    {temporalEnglish ? item.en : item.zh}
                  </a>
                ))}
              </Fragment>
            ))}
          </nav>
          {page === styleGuideRoute ? (
            <StyleGuide english={temporalEnglish} section={styleGuideSection(hash)} />
          ) : page === importOnDemandGuideRoute ? (
            <ImportOnDemandPage english={temporalEnglish} />
          ) : page === platformGuideRoute ? (
            <PlatformGuidePage english={temporalEnglish} />
          ) : page === i18nGuideRoute ? (
            <I18nGuidePage english={temporalEnglish} />
          ) : page === "components/themes" ? (
            <ComponentExamples route={page} english={temporalEnglish} />
          ) : practice ? (
            <PracticesPage english={temporalEnglish} route={page} />
          ) : (
            <QuickstartPage english={temporalEnglish} componentHome={componentHome} />
          )}
          {page === "components/themes" || practice ? (
            <MobilePreview src={window.location.href} locale={language} preferenceKey="maple-react-docs-panel">
              <nav ref={tocRef} className="toc" onClick={repeatOutlineJump} aria-label={temporalEnglish ? "On this page" : "本页目录"}>
                {page === "components/themes" ? (
                  <>
                    <ExampleOutline id="themes" english={temporalEnglish} route={page} activeId={activeOutlineId} />
                    <ComponentApiOutline page="themes" english={temporalEnglish} route={page} activeId={activeOutlineId} />
                  </>
                ) : (
                  <PracticesOutline english={temporalEnglish} route={page} activeId={activeOutlineId} />
                )}
              </nav>
            </MobilePreview>
          ) : (
            <nav ref={tocRef} className="toc" onClick={repeatOutlineJump} aria-label={temporalEnglish ? "On this page" : "本页目录"}>
              {page === styleGuideRoute ? (
                <StyleGuideOutline english={temporalEnglish} section={styleGuideSection(hash)} activeId={activeOutlineId} />
              ) : page === importOnDemandGuideRoute ? (
                <ImportOnDemandOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === platformGuideRoute ? (
                <PlatformGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === i18nGuideRoute ? (
                <I18nGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : (
                <QuickstartOutline english={temporalEnglish} activeId={activeOutlineId} />
              )}
            </nav>
          )}
        </div>
      ) : toolsPage ? (
        <div className="layout">
          <div className="mobile-components">
            <label>
              {temporalEnglish ? "AI and tools" : "AI 与工具"}
              <select
                className="mobile-components-select"
                value={href(toolsPage === "tools" ? toolsRoute : toolsPage)}
                onChange={event => navigate(event.target.value)}
              >
                {toolsNavItems.map(item => (
                  <option key={item.route} value={href(item.route)}>
                    {temporalEnglish ? item.en : item.zh}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <nav className="component-sidebar" aria-label={temporalEnglish ? "AI and tools navigation" : "AI 与工具导航"}>
            <p className="nav-label">{temporalEnglish ? "AI and tools" : "AI 与工具"}</p>
            {toolsNavItems.map(item => (
              <a
                key={item.route}
                data-docs-link
                href={href(item.route)}
                className={toolsPage === item.pageId ? "active" : undefined}
                aria-current={toolsPage === item.pageId ? "page" : undefined}
              >
                {temporalEnglish ? item.en : item.zh}
              </a>
            ))}
          </nav>
          <ToolsGuideView page={toolsPage} english={temporalEnglish} />
          <nav ref={tocRef} className="toc" onClick={repeatOutlineJump} aria-label={temporalEnglish ? "On this page" : "本页目录"}>
            <ToolsGuideOutline page={toolsPage} english={temporalEnglish} activeId={activeOutlineId} />
          </nav>
        </div>
      ) : <div className="layout">
        <div className="mobile-components">
          <label>
            {temporalEnglish ? "Find a component" : "查找组件"}
            <select className="mobile-components-select" value={href(componentRoute(page))} onChange={event => navigate(event.target.value)}>
              {groupedNavigation.map(group => (
                <optgroup key={group.id} label={temporalEnglish ? group.en : group.label}>
                  {group.links.map(link => <option key={link.route} value={href(componentRoute(link.route))}>{temporalEnglish ? link.name : link.label}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
        <nav className="component-sidebar" aria-label={temporalEnglish ? "Component navigation" : "组件导航"}>
          {groupedNavigation.map(group => <Fragment key={group.id}>
            <p className="nav-label">{temporalEnglish ? group.en : group.label}</p>
            {group.links.map(link => <a key={link.route} data-docs-link href={href(componentRoute(link.route))}
              className={page === link.route ? "active" : undefined}
              aria-current={page === link.route ? "page" : undefined}>{temporalEnglish ? link.name : link.label}</a>)}
          </Fragment>)}
        </nav>
        {page.startsWith("components/") ? <ComponentExamples route={page} english={temporalEnglish} /> : temporalPage ? <TemporalPage key={temporalPage} page={temporalPage} english={temporalEnglish} /> : page === "input" ? (
          <InputPage english={temporalEnglish} />
        ) : (
          <main id="button" className="ds-md-doc" lang={temporalEnglish ? "en-US" : "zh-CN"}>
            <h1 className="ds-md-heading ds-md-h1">{temporalEnglish ? "Button" : "Button 按钮"}</h1>
            <p className="lead">{temporalEnglish
              ? "Trigger an action with a button. Use a link button for navigation."
              : "按钮用来触发操作，链接按钮用来导航。"}</p>
            <ExampleChapters id="button" english={temporalEnglish} />
            <ComponentApi page="button" english={temporalEnglish} />
          </main>
        )}
        <MobilePreview src={window.location.href} locale={language} preferenceKey="maple-react-docs-panel">
          <nav ref={tocRef} className="toc" onClick={repeatOutlineJump} aria-label={temporalEnglish ? "On this page" : "本页目录"}>
            {examplesPage ? (
              <>
                <ExampleOutline id={exampleComponent} english={temporalEnglish} route={page} activeId={activeOutlineId} />
                <ComponentApiOutline page={exampleComponent} english={temporalEnglish} route={page} activeId={activeOutlineId} />
              </>
            ) : temporalPage || page === "button" || page === "input" ? (
              <>
                <ExampleOutline id={page} english={temporalEnglish} route={temporalPage ? undefined : "components/" + page} activeId={activeOutlineId} />
                <ComponentApiOutline page={page} english={temporalEnglish} route={temporalPage ? undefined : componentRoute(page)} activeId={activeOutlineId} />
              </>
            ) : null}
          </nav>
        </MobilePreview>
      </div>}
      </div>
    </>
  );
}
