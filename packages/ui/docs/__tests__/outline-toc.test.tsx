import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ComponentApi, ComponentApiOutline } from "../ComponentApi";
import { ExampleOutline } from "../ComponentExamples";

afterEach(cleanup);

it("renders chapter and example outline items with active state", () => {
  render(<ExampleOutline id="button" english={false} route="components/button" activeId="button-basic" />);
  expect(screen.getByText("本页目录")).toBeTruthy();
  const chapter = screen.getByRole("link", { name: "基础示例" });
  const sub = screen.getByRole("link", { name: "八种主题色" });
  expect(chapter.getAttribute("href")).toBe("#components/button/button-chapter-1");
  expect(sub.getAttribute("href")).toBe("#components/button/button-basic");
  expect(sub.className).toContain("toc-sub");
  expect(sub.className).toContain("active");
});

it("renders nested English API subheadings, Types, behavioral chapters, and CSS Variables in TOC", () => {
  render(
    <>
      <nav aria-label="本页目录">
        <ComponentApiOutline
          page="cell"
          english={false}
          route="components/cell"
          activeId="cell-slots"
        />
      </nav>
      <ComponentApi page="cell" english={false} />
    </>,
  );

  const tocLinks = screen.getByRole("navigation", { name: "本页目录" }).querySelectorAll("a");
  const titles = Array.from(tocLinks, link => link.textContent);
  expect(titles).toEqual([
    "API",
    "Cell Props",
    "Cell Slots",
    "Cell Events",
    "Cell Methods",
    "Types",
    "CSS Variables",
  ]);

  expect(screen.getByRole("link", { name: "Cell Slots" }).className).toBe("toc-sub active");
  expect(document.getElementById("cell-api")?.textContent).toBe("API");
  expect(document.getElementById("cell-types")?.textContent).toBe("Types");
  expect(document.getElementById("cell-css-variables")?.textContent).toBe("CSS Variables");
  expect(screen.getAllByText("--mp-cell-border-color").length).toBeGreaterThanOrEqual(1);
});

it("renders ::: tip, warning, and danger Markdown admonition containers with matching classes", () => {
  const markdown = [
    "## Guidelines",
    "",
    "::: warning Important Notice",
    "Prefer public `--mp-sys-*` tokens over internal registers.",
    ":::",
    "",
    "::: danger Prohibited",
    "Do not override `--mp-internal-*` tokens.",
    ":::",
  ].join("\n");

  const { container } = render(<ComponentApi page="tokens" english reference={markdown} />);
  const warning = container.querySelector(".ds-container.ds-container--warning");
  const danger = container.querySelector(".ds-container.ds-container--danger");
  expect(warning?.querySelector(".ds-container__title")?.textContent).toBe("Important Notice");
  expect(danger?.querySelector(".ds-container__title")?.textContent).toBe("Prohibited");
});
