import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Docs from "../App";
import { localizedComponentPages, readDocsLocation } from "../doc-routes";

vi.mock("@sparknest/ui-doc-preview-react", () => ({
  DemoSource: () => null,
  DocsNavigation: ({ label, children }: { label: string; children: React.ReactNode }) => <nav aria-label={label}>{children}</nav>,
  DocsSearch: () => null,
  MobilePreview: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock("../ComponentExamples", () => ({
  componentLinks: [
    { route: "components/alert", name: "Alert" },
    { route: "components/form", name: "Form" },
    { route: "components/context", name: "Context" },
    { route: "components/themes", name: "Themes" },
  ],
  ComponentExamples: ({ route, english }: { route: string; english: boolean }) => {
    const page = route.split("/")[1];
    return <main id={page} lang={english ? "en-US" : "zh-CN"}><section id={page + "-api"} /></main>;
  },
  ExampleOutline: () => null,
  LocalizedExample: () => null,
  ExampleChapters: ({ id }: { id: string }) => <section id={id + "-picker"}>Picker examples</section>,
}));
vi.mock("../ComponentApi", () => ({
  ComponentApi: () => null,
  ComponentApiOutline: () => null,
  hasComponentApi: () => false,
}));
vi.mock("../InputPage", () => ({ default: () => null }));
vi.mock("../LayoutPage", () => ({ default: () => null }));

const previousScroll = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  document.documentElement.lang = "";
  if (previousScroll) Object.defineProperty(Element.prototype, "scrollIntoView", previousScroll);
  else Reflect.deleteProperty(Element.prototype, "scrollIntoView");
});

it.each([
  ["#components/date-picker/", "date"],
  ["#components/date-range/picker", "date-range"],
  ["#components/timepicker", "time"],
  ["#components/time-range-picker", "time-range"],
  ["#daterangepicker", "date-range"],
])("opens and scrolls %s to the standalone picker examples", (hash, page) => {
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) { scrolled.push(this.id); },
  });
  window.history.replaceState(null, "", hash);
  render(<Docs />);
  expect(screen.getByRole("main").id).toBe(page);
  expect(document.querySelector('.component-sidebar a[aria-current="page"]')?.getAttribute("href")).toBe("/zh-CN/components/" + page + "/");
  expect(scrolled).toContain(page + "-picker");
});

it.each([
  ["#guide/style", false],
  ["#components/style", false],
  ["#guide/style/utilities", true],
  ["#components/utilities", true],
] as const)("opens %s under Getting started", (hash, utilities) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) { scrolled.push(this.id); },
  });
  try {
    window.history.replaceState(null, "", hash);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: "样式与主题" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "开始使用" }).getAttribute("aria-current")).toBe("page");
    expect(scrolled).toEqual(utilities ? ["utilities"] : []);
    expect(top.mock.calls).toEqual(utilities ? [] : [[0, 0]]);
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["/en-US/components/date/#datepicker", "date", "en-US", "Date"],
  ["/zh-CN/components/date-range/#daterangepicker", "date-range", "zh-CN", "DateRange 日期范围"],
  ["/preview/en-US/components/time-range/index.html#timerangepicker-range-panel", "time-range", "en-US", "TimeRange"],
])("opens %s with its locale and picker anchor", (url, page, language, title) => {
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) { scrolled.push(this.id); },
  });
  window.history.replaceState(null, "", url);
  render(<Docs />);

  expect(screen.getByRole("main").id).toBe(page);
  expect(screen.getByRole("heading", { level: 1, name: title })).toBeTruthy();
  expect(document.documentElement.lang).toBe(language);
  expect(scrolled).toContain(page + "-picker");
});

it("preserves the deployment prefix and existing hash navigation on localized pages", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/date-range/");
    render(<Docs />);
    expect(screen.getByRole("main").id).toBe("date-range");
    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/components/date-range/");
    expect(document.documentElement.lang).toBe("zh-CN");

    act(() => {
      window.history.pushState(null, "", "#components/time");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("main").id).toBe("time");
    expect(screen.getByRole("heading", { level: 1, name: "Time 时间" })).toBeTruthy();
  } finally {
    top.mockRestore();
  }
});

it("keeps an explicit documentation language when another tab changes its preference", () => {
  const path = "/preview/en-US/components/date-range/?preview=1#daterangepicker";
  Object.defineProperty(Element.prototype, "scrollIntoView", {configurable:true, value:vi.fn()});
  window.history.replaceState(null, "", path);
  localStorage.setItem("maple-react-docs-language", "zh-CN");
  render(<Docs />);

  expect(localStorage.getItem("maple-react-docs-language")).toBe("zh-CN");
  act(() => window.dispatchEvent(new StorageEvent("storage", {
    key:"maple-react-docs-language", newValue:"zh-CN",
  })));
  expect(window.location.pathname + window.location.search + window.location.hash).toBe(path);
  expect(document.documentElement.lang).toBe("en-US");
  expect(screen.getByRole("heading", {level:1, name:"DateRange"})).toBeTruthy();
});

it("opens a catalog component with the requested locale and section", async () => {
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) { scrolled.push(this.id); },
  });
  window.history.replaceState(null, "", "/preview/en-US/components/form/#formitem-props");
  render(<Docs />);

  expect(screen.getByRole("main").id).toBe("form");
  expect(screen.getByRole("main").getAttribute("lang")).toBe("en-US");
  await waitFor(() => expect(scrolled).toContain("form-api"));
});

it.each([
  ["context", "Context"],
  ["themes", "Themes"],
])("opens the registered %s examples in the localized catalog", (route, name) => {
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/" + route + "/");
    render(<Docs />);
    expect(screen.getByRole("main").id).toBe(route);
    expect(screen.getByRole("main").getAttribute("lang")).toBe("en-US");
    expect(screen.getByRole("link", { name }).getAttribute("aria-current")).toBe("page");
  } finally {
    scroll.mockRestore();
  }
});

it("does not emit a new localized route for the deferred map", () => {
  expect(localizedComponentPages).not.toContain("map");
  expect(readDocsLocation({ pathname: "/en-US/components/map/", hash: "" })).toEqual({ hash: "" });
});

it.each([
  ["/en-US/guide/style/", "Styles and themes", "Getting started", false],
  ["/preview/zh-CN/guide/style/utilities/index.html", "样式与主题", "开始使用", true],
])("opens the localized style guide from %s", (url, heading, navigation, utilities) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) { scrolled.push(this.id); },
  });
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: navigation }).getAttribute("aria-current")).toBe("page");
    expect(scrolled).toEqual(utilities ? ["utilities"] : []);
    expect(top.mock.calls).toEqual(utilities ? [] : [[0, 0]]);
  } finally {
    top.mockRestore();
  }
});

it("keeps the localized utilities link when switching languages", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value() {} });
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/style/utilities/?preview=1#utilities");
    render(<Docs />);
    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/style/utilities/");
    expect(window.location.search).toBe("?preview=1");
    expect(window.location.hash).toBe("#utilities");
    expect(screen.getByRole("heading", { level: 1, name: "样式与主题" })).toBeTruthy();
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["/en-US/guide/style/color/", "Color utilities", "Getting started"],
  ["/preview/zh-CN/guide/style/typography/", "排版样式", "开始使用"],
  ["/en-US/guide/style/palette/", "Color palette", "Getting started"],
  ["/preview/zh-CN/guide/style/elevation/", "阴影层级", "开始使用"],
  ["/en-US/guide/style/atomic-css/", "Atomic CSS", "Getting started"],
  ["/preview/zh-CN/guide/style/atomic-usage/", "常用原子样式", "开始使用"],
  ["/zh-CN/guide/style/alignment/", "容器与表单对齐", "开始使用"],
  ["/en-US/guide/style/alignment/", "Container and form alignment", "Getting started"],
])("opens a style topic from %s under Getting started", (url, heading, navigation) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: navigation }).getAttribute("aria-current")).toBe("page");
    expect(top).toHaveBeenCalledWith(0, 0);
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["#start", "开始使用", "zh-CN"],
  ["/zh-CN/guide/quickstart/", "开始使用", "zh-CN"],
  ["/preview/en-US/guide/quickstart/index.html", "Getting started", "en-US"],
])("opens the quickstart from %s", (url, heading, language) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: heading }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("main").getAttribute("lang")).toBe(language);
    expect(top).toHaveBeenCalledWith(0, 0);
  } finally {
    top.mockRestore();
  }
});

it("keeps the localized quickstart path when switching languages and follows the canonical style guide path", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/quickstart/?preview=1");
    render(<Docs />);
    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/quickstart/");
    expect(window.location.search).toBe("?preview=1");
    expect(localStorage.getItem("maple-react-docs-language")).toBe("zh-CN");
    expect(screen.getByRole("heading", { level: 1, name: "开始使用" })).toBeTruthy();

    const link = screen.getByRole("link", { name: "样式与主题" });
    expect(link.getAttribute("href")).toBe("/preview/zh-CN/guide/style/");
    fireEvent.click(link);
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/style/");
    expect(screen.getByRole("heading", { level: 1, name: "样式与主题" })).toBeTruthy();
  } finally {
    top.mockRestore();
  }
});

it("opens the localized internationalization guide and preserves the locale when navigating from Quickstart", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/i18n/index.html");
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: "Internationalization" })).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Main navigation" }).querySelector('[aria-current="page"]')?.textContent).toBe("Getting started");
    expect(screen.getByRole("main").getAttribute("lang")).toBe("en-US");

    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/i18n/index.html");

    act(() => {
      window.history.pushState(null, "", "#start");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("heading", { level: 1, name: "开始使用" })).toBeTruthy();

    const guideLink = screen.getByRole("link", { name: "国际化" });
    act(() => {
      window.history.pushState(null, "", guideLink.getAttribute("href"));
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("heading", { level: 1, name: "国际化" })).toBeTruthy();
    expect(document.documentElement.lang).toBe("zh-CN");
  } finally {
    top.mockRestore();
  }
});

it("links to the localized document pages under the deployment prefix", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/date-range/index.html");
    render(<Docs />);
    const header = screen.getByRole("navigation", { name: "Main navigation" });
    expect(header.querySelector('a[href="/preview/en-US/guide/quickstart/"]')?.textContent).toBe("Getting started");
    expect(header.querySelector('a[href="/preview/en-US/components/button/"]')?.textContent).toBe("Components");
    expect(header.querySelector('a[href="/preview/en-US/guide/ai/"]')?.textContent).toBe("AI and tools");
    expect(screen.getByRole("link", { name: "TimeRange" }).getAttribute("href"))
      .toBe("/preview/en-US/components/time-range/");
    const mobile = screen.getByRole("combobox", { name: "Find a component" }) as HTMLSelectElement;
    expect(mobile.value).toBe("/preview/en-US/components/date-range/");
    expect(Array.from(mobile.options).some(option => option.value === "/preview/en-US/components/time-range/")).toBe(true);

    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(header.querySelector('a[href="/preview/zh-CN/guide/ai/"]')?.textContent).toBe("AI 与工具");
    expect(mobile.value).toBe("/preview/zh-CN/components/date-range/");
    fireEvent.change(mobile, { target: { value: "/preview/zh-CN/components/time-range/" } });
    expect(window.location.pathname).toBe("/preview/zh-CN/components/time-range/");
    expect(screen.getByRole("main").id).toBe("time-range");
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["/preview/en-US/guide/ai/", "AI and tools", "en-US", ""],
  ["/preview/zh-CN/themes/#api", "开始使用", "zh-CN", "themes"],
])("opens %s in the matching navigation section", async (url, label, language, mainId) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) { scrolled.push(this.id); },
  });
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("main").id).toBe(mainId);
    expect(document.documentElement.lang).toBe(language);
    expect(screen.getByRole("link", { name: label }).getAttribute("aria-current")).toBe("page");
    await waitFor(() => expect(scrolled.includes("themes-api")).toBe(mainId === "themes"));
  } finally {
    top.mockRestore();
  }
});

it("links the AI guide across MCP setup, skills, tools reference, and localized LLM documentation", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/ai/");
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: "AI quick start" })).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: "Connect to Maple React MCP" }));
    expect(window.location.pathname).toBe("/preview/en-US/guide/mcp/");
    const config = JSON.parse(screen.getByRole("main").querySelector("pre code")!.textContent!);
    expect(config.mcpServers["maple-react"]).toEqual({
      url: "https://maple.show/react/mcp",
    });

    fireEvent.click(screen.getByRole("link", { name: "Skills and team rules" }));
    expect(window.location.pathname).toBe("/preview/en-US/guide/skills/");
    expect(screen.getByRole("heading", { level: 1, name: "Skills and team rules" })).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: "Tools and content reference" }));
    expect(window.location.pathname).toBe("/preview/en-US/guide/tools/");
    expect(screen.getByRole("heading", { level: 1, name: "Tools and content reference" })).toBeTruthy();

    const sidebar = screen.getByRole("navigation", { name: "AI and tools navigation" });
    fireEvent.click(sidebar.querySelector('a[href="/preview/en-US/guide/llms/"]')!);
    expect(window.location.pathname).toBe("/preview/en-US/guide/llms/");
    expect(screen.getByRole("heading", { level: 1, name: "LLM documentation" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "https://maple.show/react/llms.txt" }).getAttribute("href"))
      .toBe("https://maple.show/react/llms.txt");
    expect(screen.getByRole("link", { name: "Open the text index" }).getAttribute("href"))
      .toBe("/preview/llms.en-US.txt");
    expect(screen.getByRole("link", { name: "Open full documentation" }).getAttribute("href"))
      .toBe("/preview/llms-full.en-US.txt");
    expect(screen.getByRole("link", { name: "Open the index for this version" }).getAttribute("href"))
      .toMatch(/^\/preview\/reference\/[^/]+\/en-US\/index\.md$/);

    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/llms/");
    expect(screen.getByRole("heading", { level: 1, name: "LLM 文档" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "打开文本索引" }).getAttribute("href"))
      .toBe("/preview/llms.zh-CN.txt");
    expect(screen.getByRole("link", { name: "打开完整文档" }).getAttribute("href"))
      .toBe("/preview/llms-full.zh-CN.txt");
  } finally {
    top.mockRestore();
  }
});

it("renders the Getting started left sidebar across quickstart, style topics, themes, and practices", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/zh-CN/guide/quickstart/");
    render(<Docs />);
    const sidebar = screen.getByRole("navigation", { name: "开始使用导航" });
    expect(sidebar.querySelector('a[aria-current="page"]')?.textContent).toBe("安装与快速开始");

    fireEvent.click(sidebar.querySelector('a[href="/preview/zh-CN/guide/style/alignment/"]')!);
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/style/alignment/");
    expect(screen.getByRole("navigation", { name: "开始使用导航" }).querySelector('a[aria-current="page"]')?.textContent)
      .toBe("容器与表单对齐");

    fireEvent.click(screen.getByRole("navigation", { name: "开始使用导航" }).querySelector('a[href="/preview/zh-CN/themes/"]')!);
    expect(window.location.pathname).toBe("/preview/zh-CN/themes/");
    expect(screen.getByRole("navigation", { name: "开始使用导航" }).querySelector('a[aria-current="page"]')?.textContent)
      .toBe("主题定制");

    fireEvent.click(screen.getByRole("navigation", { name: "开始使用导航" }).querySelector('a[href="/preview/zh-CN/practices/dashboard/"]')!);
    expect(window.location.pathname).toBe("/preview/zh-CN/practices/dashboard/");
    expect(screen.getByRole("navigation", { name: "开始使用导航" }).querySelector('a[aria-current="page"]')?.textContent)
      .toBe("移动工作台看板");
  } finally {
    top.mockRestore();
  }
});
