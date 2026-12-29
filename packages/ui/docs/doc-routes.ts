import navigation from "./component-navigation.json" with { type: "json" };

export const docLanguages = ["zh-CN", "en-US"] as const;
export const dedicatedComponentPages = ["button", "input", "date", "date-range", "time", "time-range"];
export const localizedComponentPages = navigation.components
  .map(({ id }) => id)
  .filter(id => id !== "map");

export const landingRoute = "";
export const homeGuideRoute = "guide";
export const quickstartRoute = "guide/quickstart";
export const importOnDemandGuideRoute = "guide/import-on-demand";
export const platformGuideRoute = "guide/platform";
export const configurationGuideRoute = "guide/configuration";
export const controlledGuideRoute = "guide/controlled-uncontrolled";
export const emptyValuesGuideRoute = "guide/empty-values";
export const i18nGuideRoute = "guide/i18n";
export const zodValidationGuideRoute = "guide/zod-validation";
export const designTokensGuideRoute = "guide/design-tokens";
export const browserAdaptationGuideRoute = "guide/browser-adaptation";
export const ssrGuideRoute = "guide/server-side-rendering";
export const changelogRoute = "changelog";

export const toolsRoute = "guide/ai";
export const referenceGuideRoute = "guide/llms";
export const mcpGuideRoute = "guide/mcp";
export const skillsGuideRoute = "guide/skills";
export const toolsReferenceGuideRoute = "guide/tools";
export const extensionGuideRoute = "guide/extension";
export const designResourcesGuideRoute = "guide/design-resources";
export const toolsGuideRoutes = [
  toolsRoute,
  mcpGuideRoute,
  skillsGuideRoute,
  toolsReferenceGuideRoute,
  referenceGuideRoute,
  extensionGuideRoute,
  designResourcesGuideRoute,
] as const;

export function isToolsGuideRoute(route: string) {
  return (toolsGuideRoutes as readonly string[]).includes(route);
}

export const showcaseRoute = "showcase";
export const showcaseStrengthsRoute = "showcase/strengths";
export const showcaseCrossPlatformRoute = "showcase/cross-platform";
export const showcaseFormsRoute = "showcase/forms";
export const showcaseThemesRoute = "showcase/themes";
export const showcaseAsyncRoute = "showcase/async-selection";
export const showcaseLoadingRoute = "showcase/loading";
export const showcaseDataRoute = "showcase/data-workbench";
export const showcaseTouchRoute = "showcase/touch";
export const showcaseComponentsRoute = "showcase/components";
export const showcaseRoutes = [
  showcaseRoute,
  showcaseStrengthsRoute,
  showcaseCrossPlatformRoute,
  showcaseFormsRoute,
  showcaseThemesRoute,
  showcaseAsyncRoute,
  showcaseLoadingRoute,
  showcaseDataRoute,
  showcaseTouchRoute,
  showcaseComponentsRoute,
] as const;

export function isShowcaseRoute(route: string) {
  return (showcaseRoutes as readonly string[]).includes(route);
}

export const practicesRoute = "practices";
export const dashboardPracticeRoute = "practices/dashboard";
export const listPracticeRoute = "practices/list";
export const cardPracticeRoute = "practices/card";
export const detailPracticeRoute = "practices/detail";
export const formPracticeRoute = "practices/form";
export const resultPracticeRoute = "practices/result";
export const alarmPracticeRoute = "practices/alarm";
export const approvalPracticeRoute = "practices/approval";
export const warehousePracticeRoute = "practices/warehouse";
export const strategyPracticeRoute = "practices/strategy";
export const schedulePracticeRoute = "practices/schedule";
export const practicePages = [
  { id: "dashboard", route: dashboardPracticeRoute, demo: "ProjectDashboard" },
  { id: "list", route: listPracticeRoute, demo: "ProjectList" },
  { id: "card", route: cardPracticeRoute, demo: "ProjectCards" },
  { id: "detail", route: detailPracticeRoute, demo: "ProjectDetail" },
  { id: "form", route: formPracticeRoute, demo: "ProjectApplication" },
  { id: "result", route: resultPracticeRoute, demo: "ProjectResult" },
  { id: "alarm", route: alarmPracticeRoute, demo: "ProjectAlarm" },
  { id: "approval", route: approvalPracticeRoute, demo: "ProjectApproval" },
  { id: "warehouse", route: warehousePracticeRoute, demo: "ProjectWarehouse" },
  { id: "strategy", route: strategyPracticeRoute, demo: "ProjectStrategy" },
  { id: "schedule", route: schedulePracticeRoute, demo: "ProjectSchedule" },
] as const;

export function isPracticeRoute(route: string) {
  return route === practicesRoute || practicePages.some(page => page.route === route);
}

export const themesRoute = "themes";
export const styleGuideRoute = "guide/style";
export const styleUtilitiesRoute = styleGuideRoute + "/utilities";
export const styleTopics = ["color", "palette", "typography", "elevation", "atomic-css", "atomic-usage", "alignment"] as const;
export type StyleTopic = typeof styleTopics[number];

export const localizedGuidePages = [
  homeGuideRoute,
  quickstartRoute,
  importOnDemandGuideRoute,
  platformGuideRoute,
  configurationGuideRoute,
  controlledGuideRoute,
  emptyValuesGuideRoute,
  i18nGuideRoute,
  zodValidationGuideRoute,
  designTokensGuideRoute,
  browserAdaptationGuideRoute,
  ssrGuideRoute,
  changelogRoute,
  ...showcaseRoutes,
  ...toolsGuideRoutes,
  practicesRoute,
  ...practicePages.map(page => page.route),
  themesRoute,
  styleGuideRoute,
  styleUtilitiesRoute,
  ...styleTopics.map(topic => styleGuideRoute + "/" + topic),
];

export function styleGuideSection(hash: string) {
  if (hash === styleGuideRoute || hash === "components/style") return "style";
  if (hash === styleUtilitiesRoute || hash === "components/utilities") return "utilities";
  return styleTopics.find(topic => hash === styleGuideRoute + "/" + topic);
}

const localizedDocsPath =
  /\/(zh-CN|en-US)\/((?:components\/[^/]+|guide(?:\/[\w-]+(?:\/[\w-]+)?)?|practices(?:\/[\w-]+)?|showcase(?:\/[\w-]+)?|themes|changelog))(\/(?:index\.html)?)?$/;
const localizedDocsRoot = /\/(zh-CN|en-US)(\/(?:index\.html)?)?$/;

function isPublishedPage(page: string) {
  if (page.startsWith("components/")) return localizedComponentPages.includes(page.slice("components/".length));
  return localizedGuidePages.includes(page);
}

function localizedPage(pathname: string) {
  const match = localizedDocsPath.exec(pathname);
  return match && isPublishedPage(match[2]) ? match : undefined;
}

export function docsHref(
  route: string,
  language: (typeof docLanguages)[number],
  pathname = window.location.pathname,
) {
  if (route === "" || route === "landing") {
    return docsAssetHref(language + "/", pathname);
  }
  const page = route === "components/themes" ? themesRoute : route;
  if (!isPublishedPage(page)) return "#" + route;
  return docsAssetHref(language + "/" + page + "/", pathname);
}

export function docsAssetHref(filename: string, pathname = window.location.pathname) {
  const current = localizedPage(pathname) ?? localizedDocsRoot.exec(pathname);
  const base = current ? pathname.slice(0, current.index) : pathname.replace(/(?:\/index\.html|\/)$/, "");
  return base + "/" + filename;
}

export function localizeDocsPath(
  pathname: string,
  language: (typeof docLanguages)[number],
  route?: string,
) {
  if (localizedPage(pathname)) {
    return pathname.replace(localizedDocsPath, `/${language}/$2$3`);
  }
  if (localizedDocsRoot.test(pathname)) {
    return pathname.replace(localizedDocsRoot, `/${language}$2`);
  }
  if (route && route !== "landing") {
    const page = route === "components/themes" ? themesRoute : route;
    if (isPublishedPage(page)) {
      return docsHref(page, language, pathname);
    }
  }
  return docsAssetHref(language + "/", pathname);
}

export function readDocsLocation({ pathname, hash }: Pick<Location, "pathname" | "hash">) {
  const route = hash.slice(1);
  const localized = localizedPage(pathname);
  if (!localized) {
    const root = localizedDocsRoot.exec(pathname);
    if (root) return { hash: route, language: root[1] as (typeof docLanguages)[number] };
    return { hash: route };
  }
  const [, language, path] = localized;
  const page = path === themesRoute ? "components/themes" : path;

  if (!route) return { hash: page, language };
  if (route.includes("/") || ["start", "tools", "landing"].includes(route)) {
    return { hash: route, language };
  }
  if (localizedGuidePages.includes(page)) {
    return { hash: styleGuideSection(page) && route === "utilities" ? styleUtilitiesRoute : page, language };
  }
  const component = page.slice("components/".length);
  const pickerId = component.replace(/-/g, "") + "picker";
  if (["date", "date-range", "time", "time-range"].includes(component) &&
    ["picker", component + "-picker", pickerId, pickerId + "-range-panel"].includes(route)) {
    return { hash: page + "/" + component + "-picker", language };
  }
  const anchor = route === "api" || (component === "form" && route === "formitem-props")
    ? component + "-api"
    : route;
  return { hash: page + "/" + anchor, language };
}
