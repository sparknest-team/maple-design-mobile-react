import { IconGithub, IconLanguage, IconPalette } from "@maple-design/icons-react";
import {
  ComponentExamples,
  ExampleChapters,
  ExampleOutline,
  componentLinks,
} from "./ComponentExamples";
import { DocsNavigation, DocsSearch, MobilePreview, type DocsSearchItem } from "@sparknest/ui-doc-preview-react";
import "@sparknest/ui-doc-preview-react/style.css";
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { useDocsLocale } from "./i18n/use-docs-locale";
import navigation from "./component-navigation.json";
import {
  alarmPracticeRoute,
  approvalPracticeRoute,
  browserAdaptationGuideRoute,
  cardPracticeRoute,
  changelogRoute,
  configurationGuideRoute,
  controlledGuideRoute,
  dashboardPracticeRoute,
  dedicatedComponentPages,
  designTokensGuideRoute,
  detailPracticeRoute,
  docsHref,
  emptyValuesGuideRoute,
  formPracticeRoute,
  homeGuideRoute,
  i18nGuideRoute,
  importOnDemandGuideRoute,
  isPracticeRoute,
  isShowcaseRoute,
  isToolsGuideRoute,
  landingRoute,
  listPracticeRoute,
  localizeDocsPath,
  platformGuideRoute,
  practicesRoute,
  quickstartRoute,
  readDocsLocation,
  resultPracticeRoute,
  schedulePracticeRoute,
  showcaseAsyncRoute,
  showcaseComponentsRoute,
  showcaseCrossPlatformRoute,
  showcaseDataRoute,
  showcaseFormsRoute,
  showcaseLoadingRoute,
  showcaseRoute,
  showcaseStrengthsRoute,
  showcaseThemesRoute,
  showcaseTouchRoute,
  ssrGuideRoute,
  strategyPracticeRoute,
  styleGuideRoute,
  styleGuideSection,
  styleTopics,
  styleUtilitiesRoute,
  toolsRoute,
  warehousePracticeRoute,
  zodValidationGuideRoute,
} from "./doc-routes";
import brandLogo from "./brand-logo.png";
import { Themes } from "../src/themes";
import InputPage from "./InputPage";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { isRichGuideRoute, RichGuideOutline, RichGuidePage, themesGuideReference } from "./GuidePages";
import { HeaderSelect } from "./HeaderSelect";
import I18nGuidePage, { I18nGuideOutline } from "./I18nGuidePage";
import ImportOnDemandPage, { ImportOnDemandOutline } from "./ImportOnDemandPage";
import LandingPage from "./LandingPage";
import PlatformGuidePage, { PlatformGuideOutline } from "./PlatformGuidePage";
import { PracticesOutline, PracticesPage } from "./PracticesPage";
import QuickstartPage, { QuickstartOutline } from "./QuickstartPage";
import { ShowcaseOutline, ShowcasePage } from "./ShowcasePages";
import StyleGuide, { StyleGuideOutline } from "./StyleGuide";
import { temporalPageFor, temporalPageIds, temporalPages, temporalRoute, TemporalPage } from "./TemporalPage";
import { ToolsGuideOutline, ToolsGuideView, toolsNavGroups, type ToolsPageId } from "./ToolsGuidePages";

const themes = [
  { value: "light", brand: "default", mode: "light", zh: "默认亮色", en: "Default Light" },
  { value: "dark", brand: "default", mode: "dark", zh: "默认暗色", en: "Default Dark" },
  { value: "firefly-light", brand: "firefly", mode: "light", zh: "Firefly 萤火虫", en: "Firefly Light" },
  { value: "firefly-dark", brand: "firefly", mode: "dark", zh: "Firefly 萤火虫暗色", en: "Firefly Dark" },
] as const;

const componentHome = "components/button";
const dedicatedPages = new Set(dedicatedComponentPages);
const hiddenFromComponentSidebar = new Set([
  "themes",
  "theme-provider",
  "locale",
  "locale-provider",
  "color",
  "typography",
]);

export const startNavGroups: ReadonlyArray<{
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
      { route: quickstartRoute, zh: "安装与快速开始", en: "Quick Start" },
      { route: platformGuideRoute, zh: "平台选择与兼容性", en: "Platforms and compatibility" },
      { route: importOnDemandGuideRoute, zh: "按需引入", en: "Import On Demand" },
      { route: homeGuideRoute, zh: "基本介绍", en: "Introduction" },
    ],
  },
  {
    id: "conventions",
    zh: "配置与约定",
    en: "Configuration and conventions",
    items: [
      { route: configurationGuideRoute, zh: "默认值与全局配置", en: "Defaults and global configuration" },
      { route: controlledGuideRoute, zh: "受控与非受控", en: "Controlled and uncontrolled" },
      { route: emptyValuesGuideRoute, zh: "空值与阅读空文案", en: "Empty values and reading placeholders" },
      { route: i18nGuideRoute, zh: "国际化", en: "Locale" },
      { route: zodValidationGuideRoute, zh: "Zod 验证", en: "Zod Validation" },
      { route: `${styleGuideRoute}/alignment`, zh: "容器与表单对齐", en: "Container & Form Alignment" },
    ],
  },
  {
    id: "foundations",
    zh: "主题与设计基础",
    en: "Themes and Foundations",
    items: [
      { route: designTokensGuideRoute, zh: "设计变量", en: "Design Tokens" },
      { route: "components/themes", zh: "主题定制", en: "Theme Customization" },
      { route: `${styleGuideRoute}/palette`, zh: "色板", en: "Palette" },
      { route: `${styleGuideRoute}/typography`, zh: "字体排版", en: "Typography" },
      { route: styleGuideRoute, zh: "阴影与层级", en: "Elevation" },
    ],
  },
  {
    id: "utilities",
    zh: "原子化与工具类",
    en: "Utilities and Atomic CSS",
    items: [
      { route: styleUtilitiesRoute, zh: "工具类总览", en: "Utilities Overview" },
      { route: `${styleGuideRoute}/color`, zh: "颜色工具类", en: "Color Utilities" },
      { route: `${styleGuideRoute}/atomic-css`, zh: "原子化配置", en: "Atomic CSS Setup" },
      { route: `${styleGuideRoute}/atomic-usage`, zh: "常用写法", en: "Common Patterns" },
    ],
  },
  {
    id: "platform-integration",
    zh: "平台适配",
    en: "Platform integration",
    items: [
      { route: browserAdaptationGuideRoute, zh: "浏览器适配", en: "Browser Adaptation" },
      { route: ssrGuideRoute, zh: "服务端渲染", en: "Server-Side Rendering" },
    ],
  },
  {
    id: "updates",
    zh: "更新与迁移",
    en: "Updates and migration",
    items: [
      { route: changelogRoute, zh: "变更记录", en: "Changelog" },
    ],
  },
  {
    id: "showcase",
    zh: "特色与场景",
    en: "Features and scenarios",
    items: [
      { route: showcaseRoute, zh: "全部能力与场景", en: "Features and scenarios" },
      { route: showcaseStrengthsRoute, zh: "体系特色", en: "Core features" },
      { route: showcaseCrossPlatformRoute, zh: "桌面与移动", en: "Desktop and mobile" },
      { route: showcaseFormsRoute, zh: "一致的表单体验", en: "Consistent forms" },
      { route: showcaseThemesRoute, zh: "主题与品牌", en: "Themes and branding" },
      { route: showcaseAsyncRoute, zh: "异步数据选择", en: "Async selection" },
      { route: showcaseLoadingRoute, zh: "加载与等待", en: "Loading and waiting" },
      { route: showcaseDataRoute, zh: "数据与文件", en: "Data and files" },
      { route: showcaseTouchRoute, zh: "移动触控体验", en: "Mobile touch interactions" },
      { route: showcaseComponentsRoute, zh: "逐组件对照", en: "Component comparisons" },
    ],
  },
  {
    id: "practices",
    zh: "业务场景",
    en: "Business scenarios",
    items: [
      { route: practicesRoute, zh: "业务场景", en: "Best practices" },
      { route: dashboardPracticeRoute, zh: "工作台看板", en: "Operations dashboard" },
      { route: listPracticeRoute, zh: "查询列表页", en: "Query list" },
      { route: cardPracticeRoute, zh: "资源卡片页", en: "Resource cards" },
      { route: detailPracticeRoute, zh: "业务详情页", en: "Business detail" },
      { route: formPracticeRoute, zh: "分步表单页", en: "Step form" },
      { route: resultPracticeRoute, zh: "结果与异常页", en: "Results and recovery" },
      { route: alarmPracticeRoute, zh: "告警与工单运维", en: "Alarms and tickets" },
      { route: approvalPracticeRoute, zh: "审批与流程流转", en: "Approvals and workflows" },
      { route: warehousePracticeRoute, zh: "仓配与资产流转", en: "Warehouse and asset flow" },
      { route: strategyPracticeRoute, zh: "树形分类与策略配置", en: "Category tree and policy config" },
      { route: schedulePracticeRoute, zh: "巡检计划与排期", en: "Inspection scheduling" },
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

const demoLinks = componentLinks.filter(({ route }) => {
  const id = route.split("/")[1];
  return (
    id !== "input" &&
    id !== "button" &&
    !styleGuideSection(route) &&
    !temporalPageFor(id) &&
    !(styleTopics as readonly string[]).includes(id)
  );
});

const available = new Map([
  ["button", { route: "button", name: "Button" }],
  ["input", { route: "input", name: "Input" }],
  ...temporalPageIds.map(id => [id, { route: id, name: temporalPages[id].name }] as const),
  ...demoLinks.map(link => [link.route.split("/")[1], link] as const),
] as const);
const catalogIds = new Set(navigation.components.map(component => component.id));
const groupedNavigation = navigation.groups.flatMap(group => {
  const links = navigation.components.flatMap(component => {
    if (component.group !== group.id || hiddenFromComponentSidebar.has(component.id)) return [];
    const link = available.get(component.id);
    if (!link) return [];
    const name = component.name.startsWith(link.name) ? component.name : link.name + " " + component.name;
    return [{ ...link, label: name }];
  });
  return links.length ? [{ ...group, links }] : [];
});
const additionalLinks = Array.from(available, ([id, link]) => ({ id, ...link }))
  .filter(link => !catalogIds.has(link.id) && !hiddenFromComponentSidebar.has(link.id))
  .map(link => ({ ...link, label: link.name }));
if (additionalLinks.length) {
  groupedNavigation.push({
    id: "additional",
    label: "补充示例",
    en: "Additional examples",
    links: additionalLinks,
  });
}

function currentPage(hash: string, fallback = "landing") {
  if (hash === "" || hash === "landing") return "landing";
  if (hash === quickstartRoute || hash === "start") return "start";
  if (hash === toolsRoute || hash === "tools") return "tools";
  if (isToolsGuideRoute(hash)) return hash;
  if (isRichGuideRoute(hash)) return hash;
  if (isShowcaseRoute(hash)) return hash;
  if (isPracticeRoute(hash)) return hash;
  if (hash === i18nGuideRoute || hash === importOnDemandGuideRoute || hash === platformGuideRoute) return hash;
  if (styleGuideSection(hash)) return styleGuideRoute;
  const [section, id] = hash.split("/");
  if (section === "components" && dedicatedPages.has(id)) return id;
  const temporalPage = temporalRoute(hash)?.page;
  if (temporalPage) return temporalPage;
  const examplesRoute = hash.split("/", 2).join("/");
  if (demoLinks.some(link => link.route === examplesRoute)) return examplesRoute;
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
  const isEmbeddedFrame = typeof window !== "undefined" && window.parent !== window;
  const [{ hash, page }, setRoute] = useState(() => {
    const { hash } = readDocsLocation(window.location);
    return { hash, page: currentPage(hash) };
  });
  const [temporalEnglish, setTemporalEnglish] = useState(
    () => (readDocsLocation(window.location).language ?? readPreference("language")) === "en-US",
  );
  const language = temporalEnglish ? "en-US" : "zh-CN";
  useDocsLocale(language);
  const href = (route: string) => docsHref(route, language);
  const anchor = componentAnchor(hash);
  const temporalPage = temporalPageIds.find(id => id === page);
  const examplesPage = page.startsWith("components/");
  const exampleComponent = examplesPage ? page.slice("components/".length) : "";
  const practice = isPracticeRoute(page);
  const showcase = isShowcaseRoute(page);
  const richGuide = isRichGuideRoute(page);
  const toolsPage = page === "tools" || isToolsGuideRoute(page) ? (page as ToolsPageId) : undefined;
  const isLanding = page === "landing";
  const section: "landing" | "start" | "tools" | "components" = isLanding
    ? "landing"
    : page === "start" ||
        page === styleGuideRoute ||
        page === i18nGuideRoute ||
        page === importOnDemandGuideRoute ||
        page === platformGuideRoute ||
        richGuide ||
        showcase ||
        practice ||
        page === "components/themes"
      ? "start"
      : toolsPage
        ? "tools"
        : "components";

  const activeStyleSection = page === styleGuideRoute ? (styleGuideSection(hash) ?? "style") : undefined;
  const activeStartRoute =
    page === "start"
      ? quickstartRoute
      : page === styleGuideRoute
        ? activeStyleSection === "style" || activeStyleSection === "elevation"
          ? styleGuideRoute
          : `${styleGuideRoute}/${activeStyleSection}`
        : page;

  const updateRoute = useCallback(() => {
    const { hash: nextHash, language } = readDocsLocation(window.location);
    setRoute(previous => ({ hash: nextHash, page: currentPage(nextHash, previous.page) }));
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

  const navigate = useCallback(
    (url: string) => {
      window.history.pushState(null, "", url);
      updateRoute();
    },
    [updateRoute],
  );

  useEffect(() => {
    function followDocsLink(event: globalThis.MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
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
    const rawUrlHash = window.location.hash.slice(1);
    if (styleSection === "utilities" && rawUrlHash === "utilities") {
      document.getElementById("utilities")?.scrollIntoView();
    } else if (examplesPage && hash.startsWith(page + "/")) {
      const targetId = hash.slice(page.length + 1);
      const frame = requestAnimationFrame(() =>
        (document.getElementById(targetId) ?? document.getElementById(exampleComponent + "-" + targetId))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    } else if (
      isLanding ||
      hash === page ||
      hash === "components/" + page ||
      hash === quickstartRoute ||
      hash === toolsRoute ||
      styleSection
    ) {
      window.scrollTo(0, 0);
    } else if (hash.startsWith("components/" + page + "/") || temporalPage === page || /^(button-|input-)/.test(anchor)) {
      (document.getElementById(anchor) ?? document.getElementById(page + "-" + anchor))?.scrollIntoView();
    }
  }, [anchor, exampleComponent, examplesPage, hash, isLanding, page, temporalPage]);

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
      const ids = links.map(link => resolveAnchorId(link.getAttribute("href") ?? "")).filter(Boolean);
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
    return [
      ...startNavGroups.flatMap(group =>
        group.items.map(item => ({
          path: item.route,
          title: temporalEnglish ? item.en : item.zh,
          category: temporalEnglish ? group.en : group.zh,
          lang: language,
        })),
      ),
      ...toolsNavGroups.flatMap(group =>
        group.items.map(item => ({
          path: item.route,
          title: temporalEnglish ? item.en : item.zh,
          category: temporalEnglish ? group.en : group.zh,
          lang: language,
        })),
      ),
      ...groupedNavigation.flatMap(group =>
        group.links.map(link => ({
          path: componentRoute(link.route),
          title: temporalEnglish ? link.name : link.label,
          category: temporalEnglish ? group.en : group.label,
          lang: language,
        })),
      ),
    ];
  }, [language, temporalEnglish]);

  function renderMainContent() {
    if (isLanding) {
      return <LandingPage english={temporalEnglish} onStart={navigate} />;
    }
    if (section === "start") {
      if (page === styleGuideRoute) {
        return <StyleGuide english={temporalEnglish} section={styleGuideSection(hash)} />;
      }
      if (page === importOnDemandGuideRoute) {
        return <ImportOnDemandPage english={temporalEnglish} />;
      }
      if (page === platformGuideRoute) {
        return <PlatformGuidePage english={temporalEnglish} />;
      }
      if (page === i18nGuideRoute) {
        return <I18nGuidePage english={temporalEnglish} />;
      }
      if (richGuide) {
        return <RichGuidePage route={page} english={temporalEnglish} />;
      }
      if (showcase) {
        return <ShowcasePage route={page} english={temporalEnglish} />;
      }
      if (page === "components/themes") {
        return <ComponentExamples route={page} english={temporalEnglish} />;
      }
      if (practice) {
        return <PracticesPage english={temporalEnglish} route={page} />;
      }
      return <QuickstartPage english={temporalEnglish} componentHome={componentHome} />;
    }
    if (toolsPage) {
      return <ToolsGuideView page={toolsPage} english={temporalEnglish} />;
    }
    if (page.startsWith("components/")) {
      return <ComponentExamples route={page} english={temporalEnglish} />;
    }
    if (temporalPage) {
      return <TemporalPage key={temporalPage} page={temporalPage} english={temporalEnglish} />;
    }
    if (page === "input") {
      return <InputPage english={temporalEnglish} />;
    }
    return (
      <main id="button" className="ds-md-doc" lang={temporalEnglish ? "en-US" : "zh-CN"}>
        <h1 className="ds-md-heading ds-md-h1">{temporalEnglish ? "Button" : "Button 按钮"}</h1>
        <p className="lead">
          {temporalEnglish
            ? "Trigger an action with a button. Use a link button for navigation."
            : "按钮用来触发操作，链接按钮用来导航。"}
        </p>
        <ExampleChapters id="button" english={temporalEnglish} />
        <ComponentApi page="button" english={temporalEnglish} />
      </main>
    );
  }

  function renderOutlineContent() {
    if (section === "start") {
      if (page === "components/themes") {
        return (
          <>
            <ExampleOutline id="themes" english={temporalEnglish} route={page} activeId={activeOutlineId} />
            <ComponentApiOutline
              page="themes"
              english={temporalEnglish}
              route={page}
              activeId={activeOutlineId}
              reference={themesGuideReference(temporalEnglish)}
            />
          </>
        );
      }
      if (practice) {
        return <PracticesOutline english={temporalEnglish} route={page} activeId={activeOutlineId} />;
      }
      if (page === styleGuideRoute) {
        return <StyleGuideOutline english={temporalEnglish} section={styleGuideSection(hash)} activeId={activeOutlineId} />;
      }
      if (page === importOnDemandGuideRoute) {
        return <ImportOnDemandOutline english={temporalEnglish} activeId={activeOutlineId} />;
      }
      if (page === platformGuideRoute) {
        return <PlatformGuideOutline english={temporalEnglish} activeId={activeOutlineId} />;
      }
      if (page === i18nGuideRoute) {
        return <I18nGuideOutline english={temporalEnglish} activeId={activeOutlineId} />;
      }
      if (richGuide) {
        return <RichGuideOutline route={page} english={temporalEnglish} activeId={activeOutlineId} />;
      }
      if (showcase) {
        return <ShowcaseOutline route={page} english={temporalEnglish} activeId={activeOutlineId} />;
      }
      return <QuickstartOutline english={temporalEnglish} activeId={activeOutlineId} />;
    }
    if (toolsPage) {
      return <ToolsGuideOutline page={toolsPage} english={temporalEnglish} activeId={activeOutlineId} />;
    }
    if (examplesPage) {
      return (
        <>
          <ExampleOutline id={exampleComponent} english={temporalEnglish} route={page} activeId={activeOutlineId} />
          <ComponentApiOutline page={exampleComponent} english={temporalEnglish} route={page} activeId={activeOutlineId} />
        </>
      );
    }
    if (temporalPage || page === "button" || page === "input") {
      return (
        <>
          <ExampleOutline
            id={page}
            english={temporalEnglish}
            route={temporalPage ? undefined : "components/" + page}
            activeId={activeOutlineId}
          />
          <ComponentApiOutline
            page={page}
            english={temporalEnglish}
            route={temporalPage ? undefined : componentRoute(page)}
            activeId={activeOutlineId}
          />
        </>
      );
    }
    return null;
  }

  if (isEmbeddedFrame) {
    return <div className="maple-mobile-screen">{renderMainContent()}</div>;
  }

  return (
    <>
      <a href="#main-content" className="ds-skip-link">
        {temporalEnglish ? "Skip to main content" : "跳至主要内容"}
      </a>
      <header className="site-header">
        <a className="brand" aria-label="Maple Design Mobile React" data-docs-link href={href(landingRoute)}>
          <img src={brandLogo} alt="" className="site-logo" />
          <strong>
            Maple Design Mobile <small>React</small>
          </strong>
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
            ) : section === "tools" ? (
              <div className="drawer-sidebar-list">
                {toolsNavGroups.map(group => (
                  <Fragment key={group.id}>
                    <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                    {group.items.map(item => (
                      <a
                        key={item.route}
                        data-docs-link
                        href={href(item.route)}
                        className={toolsPage === item.pageId ? "active" : undefined}
                      >
                        {temporalEnglish ? item.en : item.zh}
                      </a>
                    ))}
                  </Fragment>
                ))}
              </div>
            ) : (
              <div className="drawer-sidebar-list">
                {startNavGroups.map(group => (
                  <Fragment key={group.id}>
                    <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                    {group.items.map(item => (
                      <a
                        key={item.route}
                        data-docs-link
                        href={href(item.route)}
                        className={!isLanding && activeStartRoute === item.route ? "active" : undefined}
                      >
                        {temporalEnglish ? item.en : item.zh}
                      </a>
                    ))}
                  </Fragment>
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
            <a
              key={entry.route}
              data-docs-link
              href={href(entry.route)}
              aria-current={section === entry.section ? "page" : undefined}
            >
              {entry.label}
            </a>
          ))}
          <a
            href="https://themes.maple.show/react/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {temporalEnglish ? "Themes" : "主题广场"}
          </a>
        </DocsNavigation>
        <div className="site-actions">
          <DocsSearch
            items={searchItems}
            locale={language}
            resolveHref={item => href(item.path)}
            onSelect={item => navigate(href(item.path))}
          />
          <button
            type="button"
            className="site-action site-direction"
            onClick={() => setRtl(value => !value)}
            aria-label={temporalEnglish ? "Switch reading direction" : "切换阅读方向"}
          >
            {rtl ? "RTL ←" : "LTR →"}
          </button>
          <a
            href="https://github.com/sparknest-team/maple-design-mobile-react"
            className="site-action site-github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
            title={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
          >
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
              const nextLanguage = value === "en-US" ? "en-US" : "zh-CN";
              const { pathname, search, hash } = window.location;
              const canonicalRoute =
                section === "landing"
                  ? landingRoute
                  : section === "start"
                    ? activeStartRoute
                    : toolsPage
                      ? toolsPage === "tools"
                        ? toolsRoute
                        : toolsPage
                      : componentRoute(page);
              const localized = localizeDocsPath(pathname, nextLanguage, canonicalRoute);
              if (localized && localized !== pathname) {
                window.history.replaceState(window.history.state, "", localized + search + hash);
              }
              setTemporalEnglish(nextLanguage === "en-US");
              try {
                localStorage.setItem("maple-react-docs-language", nextLanguage);
              } catch {
                // The language still applies in this tab when browser storage is unavailable.
              }
            }}
          />
        </div>
      </header>
      <div id="main-content" tabIndex={-1} style={{ display: "contents" }}>
        {isLanding ? (
          <div className="layout layout--no-sidebar">{renderMainContent()}</div>
        ) : section === "start" ? (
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
            <nav
              className="component-sidebar"
              aria-label={temporalEnglish ? "Getting started navigation" : "开始使用导航"}
            >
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
            {renderMainContent()}
            <MobilePreview src={window.location.href} locale={language} preferenceKey="maple-react-docs-panel">
              <nav
                ref={tocRef}
                className="toc"
                onClick={repeatOutlineJump}
                aria-label={temporalEnglish ? "On this page" : "本页目录"}
              >
                {renderOutlineContent()}
              </nav>
            </MobilePreview>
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
                  {toolsNavGroups.map(group => (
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
            <nav
              className="component-sidebar"
              aria-label={temporalEnglish ? "AI and tools navigation" : "AI 与工具导航"}
            >
              {toolsNavGroups.map(group => (
                <Fragment key={group.id}>
                  <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                  {group.items.map(item => (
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
                </Fragment>
              ))}
            </nav>
            {renderMainContent()}
            <MobilePreview src={window.location.href} locale={language} preferenceKey="maple-react-docs-panel">
              <nav
                ref={tocRef}
                className="toc"
                onClick={repeatOutlineJump}
                aria-label={temporalEnglish ? "On this page" : "本页目录"}
              >
                {renderOutlineContent()}
              </nav>
            </MobilePreview>
          </div>
        ) : (
          <div className="layout">
            <div className="mobile-components">
              <label>
                {temporalEnglish ? "Find a component" : "查找组件"}
                <select
                  className="mobile-components-select"
                  value={href(componentRoute(page))}
                  onChange={event => navigate(event.target.value)}
                >
                  {groupedNavigation.map(group => (
                    <optgroup key={group.id} label={temporalEnglish ? group.en : group.label}>
                      {group.links.map(link => (
                        <option key={link.route} value={href(componentRoute(link.route))}>
                          {temporalEnglish ? link.name : link.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            </div>
            <nav
              className="component-sidebar"
              aria-label={temporalEnglish ? "Component navigation" : "组件导航"}
            >
              {groupedNavigation.map(group => (
                <Fragment key={group.id}>
                  <p className="nav-label">{temporalEnglish ? group.en : group.label}</p>
                  {group.links.map(link => (
                    <a
                      key={link.route}
                      data-docs-link
                      href={href(componentRoute(link.route))}
                      className={page === link.route ? "active" : undefined}
                      aria-current={page === link.route ? "page" : undefined}
                    >
                      {temporalEnglish ? link.name : link.label}
                    </a>
                  ))}
                </Fragment>
              ))}
            </nav>
            {renderMainContent()}
            <MobilePreview src={window.location.href} locale={language} preferenceKey="maple-react-docs-panel">
              <nav
                ref={tocRef}
                className="toc"
                onClick={repeatOutlineJump}
                aria-label={temporalEnglish ? "On this page" : "本页目录"}
              >
                {renderOutlineContent()}
              </nav>
            </MobilePreview>
          </div>
        )}
      </div>
    </>
  );
}
