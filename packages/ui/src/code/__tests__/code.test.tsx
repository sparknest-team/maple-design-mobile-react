import { createRef } from "react";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Code from "..";
import HighlighterProvider, {
  type Highlighter,
} from "../../highlighter-provider";
afterEach(cleanup);
function deferred() {
  let resolve!: (value: string) => void;
  const promise = new Promise<string>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}
it("preserves source as text, applies trimming and wraps only when requested", () => {
  const source = "  <strong>A & B</strong>\n";
  const view = render(<Code code={source} data-testid="code" />);
  const root = screen.getByTestId("code");
  expect(root.textContent).toBe(source.trim());
  expect(root.querySelector("strong")).toBeNull();
  expect(root.dir).toBe("ltr");
  view.rerender(
    <Code code={source} data-testid="code" trim={false} wordWrap />,
  );
  expect(root.textContent).toBe(source);
  expect(root.classList.contains("mp-code--word-wrap")).toBe(true);
});
it("uses the nearest provider, forwards native attributes and lets a local theme win", async () => {
  const codeToHtml = vi.fn((source: string) => "<em>" + source + "</em>"),
    ref = createRef<HTMLElement>(),
    child = createRef<HTMLDivElement>();
  render(
    <HighlighterProvider
      tag="article"
      ref={ref}
      highlighter={{ codeToHtml }}
      theme="outer"
      aria-label="Snippets"
    >
      <Code ref={child} language="js" code="outer" />
      <Code theme="local" language="ts" code="local" />
      <HighlighterProvider>
        <Code code="plain" />
      </HighlighterProvider>
    </HighlighterProvider>,
  );
  await waitFor(() =>
    expect(ref.current?.querySelectorAll("em")).toHaveLength(2),
  );
  expect(ref.current).toBe(screen.getByRole("article", { name: "Snippets" }));
  expect(child.current?.textContent).toBe("outer");
  expect(codeToHtml.mock.calls).toEqual([
    ["outer", { lang: "js", theme: "outer" }],
    ["local", { lang: "ts", theme: "local" }],
  ]);
  expect(screen.getByText("plain").tagName).toBe("CODE");
});
it("shows current source while a replacement is pending and ignores out-of-order completions", async () => {
  const a = deferred(),
    b = deferred(),
    c = deferred();
  const highlighter = {
    codeToHtml: vi
      .fn()
      .mockReturnValueOnce(a.promise)
      .mockReturnValueOnce(b.promise)
      .mockReturnValueOnce(c.promise),
  };
  const element = (code: string) => (
    <HighlighterProvider highlighter={highlighter}>
      <Code code={code} />
    </HighlighterProvider>
  );
  const view = render(element("a"));
  await act(async () => a.resolve("<mark>A</mark>"));
  expect(view.container.querySelector("mark")?.textContent).toBe("A");
  view.rerender(element("b"));
  expect(view.container.textContent).toBe("b");
  expect(view.container.querySelector("mark")).toBeNull();
  view.rerender(element("c"));
  await act(async () => c.resolve("<mark>C</mark>"));
  await act(async () => b.resolve("<mark>B</mark>"));
  expect(view.container.textContent).toBe("C");
});
it("removing a highlighter leaves plain, escaped source when the old request finishes", async () => {
  const pending = deferred();
  const element = (highlighter?: Highlighter) => (
    <HighlighterProvider highlighter={highlighter}>
      <Code code="<source>" />
    </HighlighterProvider>
  );
  const view = render(element({ codeToHtml: () => pending.promise }));
  view.rerender(element());
  await act(async () => pending.resolve("<b>old</b>"));
  expect(view.container.querySelector("code")?.textContent).toBe("<source>");
  expect(view.container.querySelector("source,b")).toBeNull();
});
it.each(["throw", "reject"])(
  "keeps readable text after a highlighter failure (%s)",
  async (mode) => {
    const highlighter = {
      codeToHtml: vi.fn(() => {
        if (mode === "throw") throw Error("unavailable");
        return Promise.reject(Error("unavailable"));
      }),
    };
    const view = render(
      <HighlighterProvider highlighter={highlighter}>
        <Code code="<sample/>" />
      </HighlighterProvider>,
    );
    await act(async () => {});
    expect(view.container.querySelector("code")?.textContent).toBe("<sample/>");
    expect(view.container.querySelector("sample")).toBeNull();
  },
);
it("reruns highlighting for a language or theme change without changing source", async () => {
  const highlighter: Highlighter = {
    codeToHtml: (text, options) =>
      "<mark>" + options.lang + " " + options.theme + " " + text + "</mark>",
  };
  const element = (theme: string, lang: string) => (
    <HighlighterProvider theme={theme} highlighter={highlighter}>
      <Code language={lang} code="example" />
    </HighlighterProvider>
  );
  const view = render(element("dark", "js"));
  await screen.findByText("js dark example");
  view.rerender(element("light", "ts"));
  expect((await screen.findByText("ts light example")).tagName).toBe("MARK");
});
