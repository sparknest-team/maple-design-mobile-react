import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { LoadingOverlay } from "../../loading/LoadingOverlay";
import { BackTop } from "../../back-top";
import { Menu } from "../../menu";
import { ThemeProvider, type ThemeProviderProps } from "../index";

type Mode = Extract<ThemeProviderProps["theme"], string>;

afterEach(cleanup);
it("keeps explicit overrides across theme boundaries and updates detached buttons", () => {
  const attr = "data-mp-theme";
  const initial = document.documentElement.getAttribute(attr);
  const tree = (mode?: Mode, local?: string) =>
    <ThemeProvider theme={{mpColorScheme:"dark", mpPreset:"outer"}} styleVars={{mpAccent:"outer"}}>
      <ThemeProvider theme={mode} tag="article" data-testid="inner" styleVars={local ? {mpAccent:local} : null}>
        <BackTop visibleHeight={0} />
      </ThemeProvider>
    </ThemeProvider>;
  const view = render(tree(undefined, "inner"));
  const button = screen.getByRole("button");
  const inner = screen.getByTestId("inner");
  expect(button.parentElement).toBe(document.body);
  expect(button.getAttribute(attr)).toBe("dark");
  expect(inner.hasAttribute(attr)).toBe(false);
  expect(inner.tagName).toBe("ARTICLE");
  expect(button.style.getPropertyValue("--mp-preset")).toBe("outer");
  expect(button.style.getPropertyValue("--mp-accent")).toBe("inner");
  view.rerender(tree("light"));
  expect(inner.getAttribute(attr)).toBe("light");
  expect(button.getAttribute(attr)).toBe("light");
  expect(button.style.getPropertyValue("--mp-preset")).toBe("");
  expect(button.style.getPropertyValue("--mp-accent")).toBe("outer");
  expect(document.documentElement.getAttribute(attr)).toBe(initial);
});
it("applies the originating theme to an open menu rendered into a separate container", async () => {
  render(<><section id="destination" /><ThemeProvider theme="dark" styleVars={{"--mp-local-color":"red"}}>
    <Menu defaultOpen popupContainer="#destination" options={[{label:"Export"}]}><button>Actions</button></Menu>
  </ThemeProvider></>);
  const item = await screen.findByRole("menuitem", {name:"Export"});
  const popup = item.closest<HTMLElement>("#destination [data-mp-theme]");
  expect(popup?.getAttribute("data-mp-theme")).toBe("dark");
  expect(popup?.style.getPropertyValue("--mp-local-color")).toBe("red");
});

it("retains scope on a fullscreen loading overlay", () => {
  const host = document.createElement("div");
  const view = render(<ThemeProvider theme="dark"><LoadingOverlay host={host} loading fullscreen /></ThemeProvider>);
  const layer = document.querySelector(".mp-loading-directive--fullscreen");
  expect(layer?.parentElement).toBe(document.body);
  expect(layer?.getAttribute("data-mp-theme")).toBe("dark");
  view.unmount();
  expect(document.body.contains(layer)).toBe(false);
});

it("normalizes camel-case initials consistently on scoped and detached content", async () => {
  function tree(accent: string | null) {
    return <ThemeProvider theme="dark" styleVars={{mpSVGAccent: "outer"}}>
      <ThemeProvider data-testid="local" styleVars={accent ? {mpSVGAccent: accent} : null}>
        <Menu defaultOpen options={[{label: "Review"}]}><button>Actions</button></Menu>
      </ThemeProvider>
    </ThemeProvider>;
  }
  const view = render(tree("inner"));
  const key = "--mp-s-v-g-accent";
  const local = screen.getByTestId("local");
  const item = await screen.findByRole("menuitem", {name:"Review"});
  const popup = item.closest<HTMLElement>("[data-mp-theme]")!;
  expect(local.style.getPropertyValue(key)).toBe("inner");
  expect(popup.style.getPropertyValue(key)).toBe("inner");
  view.rerender(tree(null));
  expect(local.style.getPropertyValue(key)).toBe("");
  expect(popup.style.getPropertyValue(key)).toBe("outer");
});

it("resolves a default variable factory per provider and respects explicit overrides", () => {
  let count = 0;
  const token = "--mp-test-size" as const;
  const defaults: Parameters<typeof ThemeProvider.setPropsDefaults>[0] = {
    styleVars: () => ({ [token]: ++count + "px" }),
  };
  ThemeProvider.setPropsDefaults(defaults);
  try {
    const tree = () => <>
      <ThemeProvider data-testid="first" />
      <ThemeProvider data-testid="second" />
      <ThemeProvider data-testid="explicit" styleVars={{ [token]: "12px" }} />
      <ThemeProvider data-testid="empty" styleVars={null} />
    </>;
    const view = render(tree());
    const value = (id: string) => screen.getByTestId(id).style.getPropertyValue(token);
    expect([value("first"), value("second"), value("explicit"), value("empty")]).toEqual(["1px", "2px", "12px", ""]);
    view.rerender(tree());
    expect(count).toBe(2);

    ThemeProvider.setPropsDefaults({ styleVars: undefined });
    view.rerender(tree());
    expect([value("first"), value("second"), value("explicit"), value("empty")]).toEqual(["", "", "12px", ""]);
  } finally {
    ThemeProvider.setPropsDefaults({ styleVars: undefined });
  }
});
