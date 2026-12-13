import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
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
